# ListenBrainz activity API

`GET https://simon1g.xyz/api/listenbrainz` returns the account's currently playing ListenBrainz track.

No authentication or request parameters are required. The endpoint returns JSON and permits cross-origin browser requests from `https://simon1g.xyz`.

When a track is playing, `active_activity` contains the service name, track title (`details`), artist (`state`), a `true` now-playing flag, optional artwork URL, and a ListenBrainz profile or MusicBrainz recording URL. When no track is playing, `active_activity` is `null`. If ListenBrainz is temporarily unavailable, the endpoint returns `502` instead of reporting the user as offline.

Example with active activity:

```json
{
  "active_activity": {
    "name": "ListenBrainz",
    "details": "Track title",
    "state": "Artist name",
    "is_now_playing": true,
    "assets": {
      "large_image": "https://example.com/artwork.jpg"
    },
    "details_url": "https://listenbrainz.org/user/simon1g/"
  }
}
```
