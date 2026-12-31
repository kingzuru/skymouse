#!/usr/bin/env python3
"""Verify discovery contracts against a disposable runtime. No real mailbox credentials."""
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

DOMAIN = "skymouse.co.bw"
MAIL = "mail." + DOMAIN
WELL_KNOWN = "/.well-known/autoconfig/mail/config-v1.1.xml"
AUTO_CONFIG = "/mail/config-v1.1.xml"
POX = "/autodiscover/autodiscover.xml"
NS_ROOT = "{http://schemas.microsoft.com/exchange/autodiscover/responseschema/2006}"
NS_OUTLOOK = "{http://schemas.microsoft.com/exchange/autodiscover/outlook/responseschema/2006a}"
ORIGIN = sys.argv[1].rstrip("/")


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect())


def request(path, host=DOMAIN, method="GET", data=None, expected=200):
    headers = {"Host": host}
    if data is not None:
        headers["Content-Type"] = "text/xml; charset=utf-8"
    req = urllib.request.Request(ORIGIN + path, data=data, headers=headers, method=method)
    try:
        response = opener.open(req, timeout=15)
    except urllib.error.HTTPError as e:
        response = e
    with response:
        body = response.read()
        assert response.code == expected, (method, host, path, response.code, expected)
        print(f"{response.code} {method} {host}{path.split('?')[0]}")
        return response.headers, body


def discovery(headers, body):
    assert headers.get_content_type() in {"application/xml", "text/xml"}, headers
    assert headers.get("Cache-Control") == "no-store"
    assert headers.get("X-Content-Type-Options") == "nosniff"
    assert not headers.get("Location")
    assert not headers.get("Set-Cookie")
    assert not headers.get("WWW-Authenticate")
    assert b"probe-one@" not in body and b"probe-two@" not in body
    return ET.fromstring(body)


def pox_request(address):
    return (
        '<?xml version="1.0" encoding="utf-8"?>'
        '<Autodiscover xmlns="http://schemas.microsoft.com/exchange/autodiscover/outlook/requestschema/2006">'
        '<Request><EMailAddress>' + address + '</EMailAddress>'
        '<AcceptableResponseSchema>http://schemas.microsoft.com/exchange/autodiscover/outlook/responseschema/2006a'
        '</AcceptableResponseSchema></Request></Autodiscover>'
    ).encode()


def verify():
    first = None
    for host, path in ((DOMAIN, WELL_KNOWN), ("www." + DOMAIN, WELL_KNOWN),
                       ("autoconfig." + DOMAIN, AUTO_CONFIG), (DOMAIN, AUTO_CONFIG)):
        for name in ("probe-one", "probe-two"):
            query = urllib.parse.urlencode({"emailaddress": name + "@" + DOMAIN})
            headers, body = request(path + "?" + query, host)
            root = discovery(headers, body)
            assert root.tag == "clientConfig" and root.attrib["version"] == "1.1"
            provider = root.find("emailProvider")
            assert provider is not None and provider.attrib["id"] == DOMAIN
            assert [v.text for v in provider.findall("domain")] == [DOMAIN]
            servers = provider.findall("incomingServer") + provider.findall("outgoingServer")
            assert [v.attrib["type"] for v in servers] == ["imap", "smtp"]
            for server, port in zip(servers, ("993", "465")):
                assert server.findtext("hostname") == MAIL
                assert server.findtext("port") == port
                assert server.findtext("socketType") == "SSL"
                assert server.findtext("authentication") == "password-cleartext"
                assert server.findtext("username") == "%EMAILADDRESS%"
            first = body if first is None else first
            assert body == first, "Response must not vary by address or alias"

    headers, body = request(WELL_KNOWN, method="HEAD")
    assert headers.get_content_type() in {"application/xml", "text/xml"} and body == b""
    request(WELL_KNOWN, method="POST", data=b"", expected=405)
    request(AUTO_CONFIG, host="example.invalid", expected=404)

    first = None
    for host, path in ((DOMAIN, POX), ("www." + DOMAIN, POX),
                       ("autodiscover." + DOMAIN, "/Autodiscover/Autodiscover.xml")):
        for name in ("probe-one", "probe-two"):
            headers, body = request(path, host, "POST", pox_request(name + "@" + DOMAIN))
            root = discovery(headers, body)
            assert root.tag == NS_ROOT + "Autodiscover"
            account = root.find(f"{NS_OUTLOOK}Response/{NS_OUTLOOK}Account")
            assert account is not None
            assert account.findtext(NS_OUTLOOK + "AccountType") == "email"
            assert account.findtext(NS_OUTLOOK + "Action") == "settings"
            protocols = account.findall(NS_OUTLOOK + "Protocol")
            assert len(protocols) == 2
            for protocol, kind, port in zip(protocols, ("IMAP", "SMTP"), ("993", "465")):
                for field, value in {"Type": kind, "Server": MAIL, "Port": port,
                                     "SSL": "on", "AuthRequired": "on",
                                     "SPA": "off", "DomainRequired": "off"}.items():
                    assert protocol.findtext(NS_OUTLOOK + field) == value
                assert protocol.find(NS_OUTLOOK + "LoginName") is None
            first = body if first is None else first
            assert body == first, "Response must not vary by address or alias"

    request(POX, expected=405)
    request(POX, method="PUT", data=b"", expected=405)
    request(POX, host="example.invalid", method="POST", data=b"", expected=404)
    request("/autodiscover/not-a-route.xml", host="www." + DOMAIN, expected=404)
    headers, _ = request("/?check=1", expected=301)
    assert headers.get("Location") == "https://www." + DOMAIN + "/?check=1"
    request("/", host="www." + DOMAIN)
    print("MAIL DISCOVERY CONTRACT: PASS")


if __name__ == "__main__":
    verify()
