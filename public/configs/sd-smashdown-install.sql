-- sd-smashdown schema.
--
-- Running this by hand is OPTIONAL: server/brawl/store.lua issues the same statements at boot, so
-- the resource is drop-in. This file exists for anyone who prefers their migrations explicit, or
-- whose MySQL user can't create tables at runtime.

-- Lifetime record per character: the leaderboard.
CREATE TABLE IF NOT EXISTS sd_brawl_stats (
    citizenid  VARCHAR(64)  NOT NULL,
    name       VARCHAR(128) NOT NULL DEFAULT '',
    wins       INT UNSIGNED NOT NULL DEFAULT 0,
    losses     INT UNSIGNED NOT NULL DEFAULT 0,
    matches    INT UNSIGNED NOT NULL DEFAULT 0,
    kos        INT UNSIGNED NOT NULL DEFAULT 0,
    falls      INT UNSIGNED NOT NULL DEFAULT 0,
    dealt      DOUBLE       NOT NULL DEFAULT 0,
    earnings   BIGINT       NOT NULL DEFAULT 0,  -- net wager winnings (credits not included)
    fighters   TEXT         NULL,                -- JSON: fighter id -> matches played
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (citizenid),
    KEY leaderboard (wins, kos)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Wager stakes the server is holding for running matches. Written at match start, deleted when
-- the match settles; anything left at boot (crash / restart) is turned into refunds.
CREATE TABLE IF NOT EXISTS sd_brawl_escrow (
    id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
    match_uid  VARCHAR(32)  NOT NULL,
    citizenid  VARCHAR(64)  NOT NULL,
    amount     INT UNSIGNED NOT NULL,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY match_uid (match_uid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Money owed to a character who wasn't online to receive it; delivered on their next load.
CREATE TABLE IF NOT EXISTS sd_brawl_payouts (
    id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
    citizenid  VARCHAR(64)  NOT NULL,
    amount     INT UNSIGNED NOT NULL,
    reason     VARCHAR(64)  NOT NULL DEFAULT '',
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY citizenid (citizenid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Progression profile per character (server/brawl/progress*.lua): level / XP / Credits as columns,
-- everything else JSON text. Created on the character's first sit-down at a cabinet.
CREATE TABLE IF NOT EXISTS sd_brawl_profiles (
    citizenid    VARCHAR(64)  NOT NULL,
    name         VARCHAR(128) NOT NULL DEFAULT '',
    level        INT UNSIGNED NOT NULL DEFAULT 1,
    xp           INT UNSIGNED NOT NULL DEFAULT 0,  -- account XP into the current level
    credits      INT UNSIGNED NOT NULL DEFAULT 0,  -- progression Credits balance
    owned        LONGTEXT     NULL,                -- JSON: { fighters, skins = { id: [costumes] }, titles, banners }
    loadout      LONGTEXT     NULL,                -- JSON: { title, banner, favorite }
    season       LONGTEXT     NULL,                -- JSON: { id, xp, premium, claimed = { free, premium } }
    challenges   LONGTEXT     NULL,                -- JSON: { day, week, rerolls, daily, weekly }
    achievements LONGTEXT     NULL,                -- JSON: id -> { progress, done, claimed }
    stats        LONGTEXT     NULL,                -- JSON: ProfileStats (verified matches only)
    meta         LONGTEXT     NULL,                -- JSON: daily caps, counters, archived seasons
    created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (citizenid),
    KEY level (level)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Scheduled cups, seeded brackets, tournament ratings and pending skin deliveries.
-- Auto-created by the tournament service; the singleton row is written atomically.
CREATE TABLE IF NOT EXISTS sd_brawl_tournaments (
    id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
    state LONGTEXT NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Append-only record of every Credits movement (earned, spent, converted) and every cash purchase
-- (credit packs, the premium pass), with the Credits balance after it.
CREATE TABLE IF NOT EXISTS sd_brawl_ledger (
    id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    citizenid  VARCHAR(64)     NOT NULL,
    kind       VARCHAR(32)     NOT NULL,           -- match | shop_fighter | shop_skin | shop_bundle | pack | pass_premium | pass_claim | achievement
    credits    INT             NOT NULL DEFAULT 0, -- Credits delta (+ earned / - spent)
    cash       INT             NOT NULL DEFAULT 0, -- in-game cash spent
    balance    INT             NOT NULL DEFAULT 0, -- Credits balance after this row
    ref        VARCHAR(96)     NOT NULL DEFAULT '',
    created_at TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY citizenid (citizenid, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Ranked ladder (docs/RANKED.md): one row per character, ranked season and mode. `data` is the
-- whole ranked entry as JSON (MMR, RP, placements, peak, shield, same-opponent counters, last pick);
-- the other columns copy it for the leaderboard. Rows of earlier seasons stay: they are the history.
CREATE TABLE IF NOT EXISTS sd_brawl_ranked (
    cid        VARCHAR(64) NOT NULL,
    season     VARCHAR(16) NOT NULL,              -- 'r1', 'r2', ... (own 60-day ranked seasons)
    mode       VARCHAR(4)  NOT NULL,              -- '1v1' | '2v2'
    name       VARCHAR(64) NOT NULL DEFAULT '',
    mmr        INT         NOT NULL DEFAULT 1200,
    tier       TINYINT     NULL,                  -- 1 rookie .. 7 legend, NULL = in placements
    division   TINYINT     NULL,                  -- 4 = IV .. 1 = I, NULL for Legend / placements
    rp         INT         NOT NULL DEFAULT 0,    -- RP 0-100 (LP for Legends)
    wins       INT         NOT NULL DEFAULT 0,
    losses     INT         NOT NULL DEFAULT 0,
    data       LONGTEXT    NOT NULL,
    updated_at TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (cid, season, mode),
    KEY board (season, mode, tier, division, rp)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Social (server/brawl/social*.lua): per character, its friend code (generated on first use, never changed), profile
-- showcase and when it was last seen.
CREATE TABLE IF NOT EXISTS sd_brawl_social (
    cid        VARCHAR(64)  NOT NULL,
    code       CHAR(7)      NOT NULL,                -- 'SD-' + 4 chars from 23456789ABCDEFGHJKLMNPQRSTUVWXYZ
    showcase   LONGTEXT     NULL,                    -- JSON: { achievements = [id], skins = [{ fighter, costume }] }
    last_seen  INT UNSIGNED NOT NULL DEFAULT 0,      -- unix s, written on disconnect / arcade close
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (cid),
    UNIQUE KEY code (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Friend requests and friendships: one row per pair, stored normalised (a_cid < b_cid).
CREATE TABLE IF NOT EXISTS sd_brawl_friends (
    a_cid      VARCHAR(64)  NOT NULL,
    b_cid      VARCHAR(64)  NOT NULL,
    state      ENUM('pending','friends') NOT NULL,
    requester  VARCHAR(64)  NOT NULL,                -- who sent the request
    created_at INT UNSIGNED NOT NULL,                -- unix s: request sent, then friends since
    PRIMARY KEY (a_cid, b_cid),
    KEY b_cid (b_cid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Blocks: `cid` blocked `blocked_cid`.
CREATE TABLE IF NOT EXISTS sd_brawl_blocks (
    cid         VARCHAR(64)  NOT NULL,
    blocked_cid VARCHAR(64)  NOT NULL,
    created_at  INT UNSIGNED NOT NULL,
    PRIMARY KEY (cid, blocked_cid),
    KEY blocked_cid (blocked_cid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Match history: one row per verified match with at least two humans (vs-CPU matches are not recorded).
CREATE TABLE IF NOT EXISTS sd_brawl_matches (
    id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    ended_at    INT UNSIGNED    NOT NULL,            -- unix s
    mode        VARCHAR(12)     NOT NULL,            -- 'casual' | 'ranked1v1' | 'ranked2v2' | 'cup'
    stage       VARCHAR(32)     NOT NULL,
    frames      INT UNSIGNED    NOT NULL DEFAULT 0,
    winner_team TINYINT         NULL,
    winner_slot TINYINT         NULL,
    players     LONGTEXT        NOT NULL,            -- JSON: per slot { cid (null for a CPU), name, fighter, costume, team, place, kos, falls }
    PRIMARY KEY (id),
    KEY ended_at (ended_at)                          -- /brawladmin's activity (the last week); store.lua adds it to older tables
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- One row per human per recorded match (history + recent players), pruned to each character's newest 50.
CREATE TABLE IF NOT EXISTS sd_brawl_match_players (
    match_id BIGINT UNSIGNED NOT NULL,
    cid      VARCHAR(64)     NOT NULL,
    ended_at INT UNSIGNED    NOT NULL,
    PRIMARY KEY (match_id, cid),
    KEY cid (cid, ended_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Arcades (/brawladmin, server/brawl/arcades.lua): the panel's changes to configs/shared/cabinets.lua, merged by id.
-- A row with a config group's id replaces it (or hides it, removed = 1); any other row is an arcade placed in game.
CREATE TABLE IF NOT EXISTS sd_brawl_arcades (
    id         VARCHAR(48)  NOT NULL,                -- the arcade (lobby) id: a config group's, or slugged from the label
    label      VARCHAR(64)  NOT NULL,
    seats      LONGTEXT     NOT NULL,                -- JSON: [{ x, y, z, w, exact }] - 1-4 cabinets, exact = placed with the placer
    blip       LONGTEXT     NULL,                    -- JSON: true / false / a style table
    models     LONGTEXT     NULL,                    -- JSON: string[] model override (a config group's), NULL = the default
    removed    TINYINT(1)   NOT NULL DEFAULT 0,      -- 1 = a deleted config arcade (the row hides it)
    updated_by VARCHAR(64)  NULL,                    -- the admin who last changed it
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Friend search uses an index on sd_brawl_profiles.name; store.lua adds it at boot. By hand, once (it errors with
-- "Duplicate key name" when already there): ALTER TABLE sd_brawl_profiles ADD KEY name (name);
-- The same for a sd_brawl_matches made before its ended_at index: ALTER TABLE sd_brawl_matches ADD KEY ended_at (ended_at);
