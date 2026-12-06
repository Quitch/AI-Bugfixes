"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { REPO } = require("../scripts/lib/commands.js");
const {
  changelogSection,
  compareVersions,
  isMinifiedOnMaster,
  minifyJson,
  releaseHeading,
  releaseModinfo,
} = require("../scripts/lib/release.js");

const read = (file) => fs.readFileSync(path.join(REPO, file), "utf8");

// The files release-master.js minifies, chosen by the same rule.
function listMinified(dir) {
  const out = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      out.push(...listMinified(full));
    } else if (
      isMinifiedOnMaster(path.relative(REPO, full).split(path.sep).join("/"))
    ) {
      out.push(full);
    }
  }
  return out;
}

const CHANGELOG =
  "# CHANGELOG\n\n## v2.15.0 - 2026-12-06\n\n- One\n- Two\n\n## v2.14.0 - 2023-09-02\n\n- Old\n";

const DEVELOP_MODINFO =
  '{\n  "identifier": "com.pa.quitch.AIBugfixEnhancement-dev",\n  "display_name": "AI Bugfixes and Enhancements DEV",\n  "version": "2.15.0",\n  "icon": "https://raw.githubusercontent.com/Quitch/AI-Bugfixes/develop/images/icon.png",\n  "priority": 95\n}\n';
const MASTER_MODINFO =
  '{\n  "identifier": "com.pa.quitch.AIBugfixEnhancement",\n  "display_name": "AI Bugfixes and Enhancements",\n  "version": "2.14.0",\n  "icon": "https://raw.githubusercontent.com/Quitch/AI-Bugfixes/develop/images/icon.png",\n  "priority": 50\n}\n';

describe("releaseHeading", () => {
  it("reads the first heading's version and date", () => {
    assert.deepEqual(releaseHeading(CHANGELOG), {
      version: "2.15.0",
      date: "2026-12-06",
    });
  });

  it("refuses an Unreleased first heading", () => {
    assert.throws(
      () => releaseHeading("# CHANGELOG\n\n## Unreleased\n\n## v2.14.0 - x\n"),
      /"## Unreleased", not ## v<version> - <date>/
    );
  });

  it("refuses a version part with a leading zero", () => {
    assert.throws(
      () => releaseHeading("# CHANGELOG\n\n## v2.15.00 - 2026-12-06\n"),
      /version "2.15.00", not <major>.<minor>.<patch> with no leading zeros/
    );
  });

  it("refuses a changelog with no heading", () => {
    assert.throws(() => releaseHeading("# CHANGELOG\n"), /no ## heading/);
  });
});

describe("compareVersions", () => {
  it("orders by major, then minor, then patch, as numbers", () => {
    assert.equal(compareVersions("2.14.0", "2.14.0"), 0);
    assert.ok(compareVersions("2.15.0", "2.14.0") > 0);
    assert.ok(compareVersions("2.14.1", "2.14.0") > 0);
    assert.ok(compareVersions("2.13.1", "2.14.0") < 0);
    assert.ok(compareVersions("2.10.0", "2.9.0") > 0);
    assert.ok(compareVersions("3.0.0", "2.99.99") > 0);
  });

  it("refuses a master version that is not <major>.<minor>.<patch>", () => {
    assert.throws(
      () => compareVersions("2.15.0", "1.2"),
      /master's version "1.2" is not <major>.<minor>.<patch>/
    );
    assert.throws(
      () => compareVersions("2.15.0", "2.14.00"),
      /master's version "2.14.00" is not <major>.<minor>.<patch>/
    );
  });
});

describe("changelogSection", () => {
  it("returns the named section's body", () => {
    assert.equal(changelogSection(CHANGELOG, "2.15.0"), "- One\n- Two\n");
  });

  it("returns the last section up to the end of the file", () => {
    assert.equal(changelogSection(CHANGELOG, "2.14.0"), "- Old\n");
  });

  it("does not match a version that only shares a prefix", () => {
    assert.throws(
      () => changelogSection(CHANGELOG, "2.15"),
      /no ## v2\.15 heading/
    );
  });
});

describe("minifyJson", () => {
  it("removes whitespace between tokens only", () => {
    assert.equal(
      minifyJson('{\r\n  "a b": [ 1, "x\\" y" ],\n\t"c":\n {} }\n', "t"),
      '{"a b":[1,"x\\" y"],"c":{}}'
    );
  });

  it("keeps number literals as written", () => {
    assert.equal(
      minifyJson('{ "n": 1.0, "e": 1e3 }', "t"),
      '{"n":1.0,"e":1e3}'
    );
  });

  it("keeps a duplicate key rather than dropping one", () => {
    assert.equal(minifyJson('{ "a": 1, "a": 2 }', "t"), '{"a":1,"a":2}');
  });

  it("names the file it cannot parse", () => {
    assert.throws(
      () => minifyJson("{ 'a': 1 }", "pa/x.json"),
      /^Error: pa\/x\.json: not valid JSON/
    );
  });

  it("is lossless and idempotent over every file under pa/", () => {
    const files = listMinified(path.join(REPO, "pa"));
    assert.ok(files.length > 0);
    for (const file of files) {
      const label = path.relative(REPO, file);
      const text = fs.readFileSync(file, "utf8");
      const minified = minifyJson(text, label);
      assert.deepEqual(JSON.parse(minified), JSON.parse(text), label);
      assert.equal(minifyJson(minified, label), minified, label);
      assert.doesNotMatch(minified, /\n/, label);
    }
  });
});

describe("isMinifiedOnMaster", () => {
  it("minifies JSON under pa/ only", () => {
    assert.ok(
      isMinifiedOnMaster("pa/ai/factory_builds/bugs/factory_land_builds.json")
    );
    assert.ok(
      isMinifiedOnMaster("pa/units/land/missile_facility/large_DOT_ammo.json")
    );
    assert.ok(!isMinifiedOnMaster("modinfo.json"));
    assert.ok(!isMinifiedOnMaster("package.json"));
  });
});

describe("releaseModinfo", () => {
  it("changes the identifier and display name, and nothing else", () => {
    const out = releaseModinfo(DEVELOP_MODINFO, MASTER_MODINFO);
    assert.equal(
      out,
      DEVELOP_MODINFO.replace(
        "AIBugfixEnhancement-dev",
        "AIBugfixEnhancement"
      ).replace("Enhancements DEV", "Enhancements")
    );
  });

  const repoModinfo = read("modinfo.json");
  it(
    "keeps the layout of this repo's modinfo.json",
    { skip: !/-dev"/.test(repoModinfo) && "master's own modinfo.json" },
    () => {
      const out = releaseModinfo(repoModinfo, MASTER_MODINFO);
      const beforeLines = repoModinfo.split("\n");
      const changed = out
        .split("\n")
        .filter((line, i) => line !== beforeLines[i]);
      assert.equal(out.split("\n").length, beforeLines.length);
      assert.equal(changed.length, 2);
    }
  );

  it("refuses a master that carries the -dev identifier", () => {
    assert.throws(
      () => releaseModinfo(DEVELOP_MODINFO, DEVELOP_MODINFO),
      /should be the release identifier/
    );
  });

  it("refuses a modinfo.json with the key twice", () => {
    assert.throws(
      () =>
        releaseModinfo(
          DEVELOP_MODINFO.replace(
            '"version"',
            '"display_name": "x",\n  "version"'
          ),
          MASTER_MODINFO
        ),
      /modinfo.json display_name: expected one match, found 2/
    );
  });
});
