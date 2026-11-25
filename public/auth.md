# simon1g auth.md

## Audience

This document is for AI agents and other automated clients that access the public simon1g API.

## Registration and provisioning

Agent registration and credential provisioning are not supported. There is no registration or provisioning endpoint, and the service does not issue agent credentials. No OAuth authorization server or protected-resource metadata is published because the documented API is public and does not require authentication.

## Supported access

`GET https://simon1g.xyz/api/listenbrainz` returns the account's currently playing ListenBrainz track, or `null` when no activity is available. The endpoint is read-only and requires no authentication.

Supported API method: `GET`.

Registration methods: none.

## Credential use

Do not send bearer tokens, identity assertions, or other credentials to this API. No credentials are required, accepted, or issued for the documented endpoint.