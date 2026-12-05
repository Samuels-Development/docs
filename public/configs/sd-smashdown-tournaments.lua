-- Server-wide 1v1 cups. Times are Unix/UTC, independent of players' clocks.
return {
    Enabled = true, -- requires progression and a healthy match verifier
    Name = 'Los Santos Cup',
    EveryMinutes = 60,
    RegistrationMinutes = 15,
    MinPlayers = 4,
    BracketSize = 8, -- 4, 8 or 16; similar-rated entrants share a division
    MaxPlayers = 128,
    ReadySeconds = 180, -- each round: both players pick a fighter and check in
    RecoverySeconds = 300, -- extra check-in time after a resource restart
    MaxRematches = 2, -- draws / unverifiable fights are replayed; then the division is cancelled
    Stocks = 3,
    Time = 5,
    -- Neutral stages only (no hazards, nothing moves): the competitive shapes alternate round to
    -- round - Battlefield-style (rooftop, grove, vinewood), two platforms (legion), flat (golf).
    -- Each round plays the next stage; each cup starts one stage further along, so every listed
    -- stage gets played even when a bracket has fewer rounds. Filtered against enabled stages.
    Stages = { 'rooftop', 'legion', 'grove', 'golf', 'vinewood' },
    InitialRating = 1000,
    RatingK = 32,
    Rewards = {
        champion = { kind = 'skin', fighter = 'franklin', skin = 5 },
        finalist = { kind = 'skin', fighter = 'franklin', skin = 3 },
    },
    History = 24, -- finished cups retained for the bracket browser
}
