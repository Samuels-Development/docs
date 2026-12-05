return {
    Enabled = true,
    MinLevel = 5,
    -- Ranked seasons run on their own clock (never tied to the battle pass). Season n starts at
    -- StartDate + (n-1) * LengthDays (00:00 UTC) and the next one starts the moment it ends.
    Season = { StartDate = '2026-10-04', LengthDays = 60 },
    StartMMR = 1200,
    K = { { games = 10, k = 40 }, { games = 30, k = 32 }, { k = 24 } },
    DuoBonus = 30,
    RP = { Scale = 40, Drift = 8, DriftPer = 15, Min = 8, Max = 35, DemoteTo = 75, Shield = 3 },
    -- MMR where each tier begins (each band is split into 4 divisions; Kingpin's band is 150 wide too).
    Bands = { 0, 1000, 1150, 1300, 1450, 1600 },
    -- MMR shown as where Legend begins in the catalog (Kingpin's band is 150 wide).
    LegendMmr = 1750,
    Placement = { Games = 5, ResetGames = 3, CapTier = 5, CapDiv = 4 },
    Legend = { DecayAfterDays = 7, DecayLp = 20 },
    SoftReset = 0.5,
    SameOpponent = { Full = 5, Half = 10 },
    Queue = { Window = 100, Widen = 50, WidenEvery = 10, MaxWindow = 600, AnyoneAfter = 120, RematchAvoid = 60 },
    Accept = { Seconds = 10, Lockout = 120, LockoutMax = 1800 },
    Pick = { Seconds = 30, VersusSeconds = 4 },
    Rules = { Stocks = 3, Time = 7 },
    Stages = { 'rooftop', 'pier', 'grove', 'vinewood', 'legion', 'golf' },
    Party = { MaxTierGap = 2 }, -- a duo (the shared party, configs/server/party.lua) at most this many tiers apart in 2v2
    LeaverTeammateScale = 0.5,
    Rewards = {
        Credits = { 0, 500, 1000, 1500, 2500, 4000, 6000 }, -- by tier index
        -- Season n's ranked skin; a season without an entry grants none (logged).
        SeasonSkins = { [1] = { Fighter = 'franklin', MinTier = 3, Skins = { [3] = 6, [4] = 7, [5] = 8, [6] = 9, [7] = 10 } } },
    },
}
