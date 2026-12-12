// Creates the local database from the seed file on first run
import {copyFileSync, existsSync} from "node:fs";

if (!existsSync("db.json")) copyFileSync("db.seed.json", "db.json");
