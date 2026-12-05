-- Party: one party for casual and the Ranked 2v2 duo (docs/superpowers/specs/2026-10-04-party-design.md).
-- Server-only. Needs Social on (configs/server/social.lua Enabled, and so progression): a party's
-- members go on the wire as their pids, and Social's blocks gate every invite / join / fill.
return {
    Enabled = true,
    MaxMembers = 4,           -- members per party (1..4; FIND PLAYERS guests take the other seats)
    InviteSeconds = 60,       -- an unanswered party invite lapses after this many seconds
    GraceSeconds = 30,        -- a member who disconnects / switches character / closes the arcade keeps their place this long
    Fill = { Enabled = true, TickSeconds = 2 }, -- FIND PLAYERS: strangers fill empty party-lobby seats; seconds between fill passes
    QuickPlay = { Enabled = true },            -- QUICK PLAY on the casual menu (needs Fill)
    NotifyOutside = true,     -- a party invite notifies a player whose arcade is closed (framework notification)
    NotifyCooldown = 600,     -- seconds: at most one such notification per inviter and invitee in this window
}
