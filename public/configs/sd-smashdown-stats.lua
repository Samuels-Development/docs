-- SERVER-ONLY (not in fxmanifest files{}): lifetime stats + the leaderboard (sd_brawl_stats).
return {
    Enabled = true, -- false = nothing is recorded and the leaderboard is always empty

    -- Humans a match needs at its start to count toward wins/losses/KOs. 2 keeps the leaderboard
    -- about beating people: set 1 to count solo matches against CPUs too.
    MinHumans = 2,

    LeaderboardSize = 10, -- rows returned (top N by wins, then KOs)
    CacheSeconds = 60, -- the leaderboard is re-queried at most this often
}
