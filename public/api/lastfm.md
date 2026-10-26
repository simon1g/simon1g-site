# Last.fm activity API

`GET https://simon1g.xyz/api/lastfm` returns the account's currently playing Last.fm track.

No authentication or request parameters are required. The endpoint returns JSON and permits cross-origin browser requests from `https://simon1g.xyz`.

When a track is playing, `active_activity` contains the service name, track title (`details`), artist (`state`), a `true` now-playing flag, optional artwork URL, and the Last.fm track URL. When no track is playing, or activity data is unavailable, `active_activity` is `null`.

Example with active activity:

```json
{
  "active_activity": {
    "name": "Last.fm",
    "details": "Track title",
    "state": "Artist name",
    "is_now_playing": true,
    "assets": {
      "large_image": "https://example.com/artwork.jpg"
    },
    "details_url": "https://www.last.fm/music/Artist/_/Track"
  }
}
```
