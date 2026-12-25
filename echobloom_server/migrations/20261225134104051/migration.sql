BEGIN;

--
-- ACTION CREATE TABLE
--
CREATE TABLE "bloom" (
    "id" bigserial PRIMARY KEY,
    "title" text NOT NULL,
    "artist" text NOT NULL,
    "source" text NOT NULL,
    "signature" json NOT NULL,
    "parentId" bigint,
    "created" timestamp without time zone NOT NULL
);


--
-- MIGRATION VERSION FOR echobloom
--
INSERT INTO "serverpod_migrations" ("module", "version", "timestamp")
    VALUES ('echobloom', '20261225134104051', now())
    ON CONFLICT ("module")
    DO UPDATE SET "version" = '20261225134104051', "timestamp" = now();

--
-- MIGRATION VERSION FOR serverpod
--
INSERT INTO "serverpod_migrations" ("module", "version", "timestamp")
    VALUES ('serverpod', '20261016112037532', now())
    ON CONFLICT ("module")
    DO UPDATE SET "version" = '20261016112037532', "timestamp" = now();


COMMIT;
