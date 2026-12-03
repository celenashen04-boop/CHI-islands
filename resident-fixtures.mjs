import { examplePlantId, isExamplePlant, sceneryPlantId, sceneryPlantPoints, specimenPoint, supplementalPlantId } from './public/island-kit/specimen-points.mjs';

const examples = [
  {
    title: 'A quiet route through busy places',
    idea: 'A walking map highlights benches, shade, and places to pause. People can plan a gentler route before entering a busy space.',
    question: 'How could we show sensory comfort without assuming everyone has the same needs?',
    discussion: [
      'I would find a preview of noise and shade useful, especially before a first visit.',
      'Could the map also show an easy way to leave each stop? That would help me plan a break.',
      'Yes. I would make the exit route and step-free access visible beside every rest point.',
    ],
  },
  {
    title: 'How much rain did this garden catch?',
    idea: 'A small display at a community rain garden compares the water captured by different beds after each storm.',
    question: 'What would help volunteers use the readings to decide when to water?',
    discussion: [
      'I would start with a simple “still moist” or “ready to water” cue, then offer the readings as a second layer.',
      'Could we also show when the measurement was taken? An old reading can be misleading after a sunny day.',
      'Good point. We could show the reading time and the last rainfall beside that cue.',
    ],
  },
  {
    title: 'A playground that remembers a rule',
    idea: 'Children leave an invented game rule at a play station for the next group to reuse or change.',
    question: 'How can newer or younger players contribute a rule without needing to read or write?',
    discussion: [
      'Could kids arrange picture tiles instead of writing? They could show a move by pointing and acting it out.',
      'I like that. An optional “show me” round would let a new group try the rule before changing it.',
      'We could give the next group two equally visible choices: try this rule or make another one.',
    ],
  },
];

const sceneryTopics = [
  [
    ['A bench when you need one', 'A map of public seating with shade and backrests.', 'Which bench details help you decide where to rest?', 'A photo from seated height would help me check how exposed the bench feels.'],
    ['Quiet hours at the clinic', 'An appointment tool highlights lower-noise periods.', 'Would a quiet-hours filter help people plan a visit?', 'Please show how recently the quiet-hours estimate was updated.'],
    ['A route you can pause', 'Step-free routes show safe places to pause without blocking others.', 'What makes a pause point genuinely comfortable?', 'I would mark whether a wheelchair can turn around at each stop.'],
    ['A more readable medication reminder', 'A reminder compares plain language, icons, and audio cues.', 'Which cue is easiest to understand when you are tired?', 'Let people replay the audio at their own pace.'],
    ['Sensory cues at a busy entrance', 'An entrance preview shows expected light, noise, and seating.', 'Which sensory information helps first-time visitors most?', 'A simple note about sudden sounds might matter more than average volume.'],
    ['Finding restrooms with confidence', 'An access map shows entry widths and turning space.', 'What should a user be able to check before leaving home?', 'Photos of the approach would help when the door is around a corner.'],
    ['Flexible prompts for a daily stretch', 'A gentle reminder can be rescheduled without streaks or penalties.', 'When should a movement prompt stay quiet?', 'People could set a window around work or caring schedules.'],
  ],
  [
    ['When is the community soil ready?', 'A shared indicator helps volunteers decide when to check the soil.', 'How should the indicator show uncertainty?', 'A distinct “check by hand” state would be clearer than a percentage alone.'],
    ['Where did the roof runoff go?', 'A marker traces rain from a roof into a planted bed.', 'Which part of the route is hardest to understand?', 'Showing overflow after heavy rain would make the whole system clearer.'],
    ['A logbook for the seed library', 'A small kiosk lets gardeners record what germinated and what did not.', 'What is the quickest useful record to leave?', 'I would record the date and a rough light condition, with a photo optional.'],
    ['A refill map that stays current', 'Visitors can flag whether a refill point works or is closed.', 'How old can an update be before it loses value?', 'Show the timestamp and whether anyone has checked it since.'],
    ['A pollinator count for beginners', 'A guided observation helps neighbors notice common flower visitors.', 'What can people reliably identify without training?', 'Start with broad categories and make “unsure” a valid answer.'],
  ],
  [
    ['A story another group can finish', 'Children leave a short picture sequence for the next group to continue.', 'How can the next group join without reading instructions?', 'Keep the first example beside blank pieces they can move right away.'],
    ['Building a marble run together', 'A shared play station lets children combine short tracks.', 'What helps a child join a build already in progress?', 'Leave a visible spare connection point so joining feels invited.'],
    ['Many ways to take a turn', 'A play station accepts a gesture, a sound, or a placed token.', 'How can players tell whose turn it is across all three inputs?', 'A shared light cue could acknowledge a turn without requiring sound.'],
  ],
];

const progressProfiles = {
  seed: {water: 0, comments: 1, inactiveDays: 1},
  sprout: {water: 1, comments: 2, inactiveDays: 1},
  sapling: {water: 2, comments: 2, inactiveDays: 1},
  young: {water: 2, comments: 3, inactiveDays: 1},
  mature: {water: 6, comments: 8, inactiveDays: 1},
  dormant: {water: 6, comments: 8, inactiveDays: 24},
  dormantSprout: {water: 1, comments: 2, inactiveDays: 24},
  dormantSapling: {water: 2, comments: 2, inactiveDays: 24},
  dormantYoung: {water: 2, comments: 3, inactiveDays: 24},
};
const featuredProgress = ['sprout', 'young', 'mature'];
const sceneryProgress = [
  ['seed', 'sprout', 'young', 'mature', 'mature', 'dormant', 'young'],
  ['young', 'seed', 'mature', 'dormant', 'mature'],
  ['sprout', 'young', 'mature'],
];
const supplementalTopics = [
  [
    ['sapling', 'A quieter place to wait', 'A waiting-room display lets patients choose somewhere with less noise or foot traffic.', 'How could the display show a quiet spot that is already occupied?', 'A simple seat count might be enough without showing who is there.'],
    ['dormantSprout', 'A break before the next task', 'A shared study timer offers a pause when several people need one.', 'How can someone ask for a break without explaining why?', 'Let everyone request a pause anonymously and show it at the next transition.'],
  ],
  [
    ['sapling', 'Signs for a shared compost bin', 'A lid uses examples of local food scraps to help neighbors sort them.', 'Which mistakes would be easiest to prevent at the bin?', 'Show familiar examples first and put tricky items on a separate card.'],
    ['dormantSapling', 'A forecast for line drying', 'A neighborhood display estimates when laundry hung outside will dry.', 'What should the display say when rain is possible but uncertain?', 'I would show a range of drying times with a clear rain warning.'],
  ],
  [
    ['dormantSprout', 'A game that pauses for new players', 'An outdoor game offers a short practice round when someone joins.', 'How can a newcomer ask for practice without stopping the whole game?', 'A nearby practice tile could let them learn one move while play continues.'],
    ['dormantYoung', 'A shared map for a pretend town', 'Children add reusable signs and landmarks to a play mat as they invent stories.', 'How can we help two groups merge their versions of the town?', 'Give each group a connecting road they can join wherever it makes sense.'],
  ],
];
const extraReplies = [
  'Could we test that in a short pilot before deciding what to build?',
  'I would ask participants where the example felt clear and where they had to guess.',
  'Could the pilot include people who have never used this kind of tool?',
  'An optional follow-up would help us learn whether the feature is still useful the next week.',
  'We could ask everyone to try the same scenario and capture what they do first.',
  'I would also record what they choose to skip, since that might show where the design gets in the way.',
  'Let’s include a blank response so people can raise something we missed.',
];

function sampleOrigin(id, displayIsland, occupied = [displayIsland]) {
  const firstOffset = 1 + Number(id.at(-1)) % 2;
  return [firstOffset, 3 - firstOffset]
    .map(offset => (displayIsland + offset) % examples.length)
    .find(island => !occupied.includes(island));
}

export function seedResidentExamples(db) {
  db.exec('CREATE TABLE IF NOT EXISTS workbench_example_setup (plant TEXT PRIMARY KEY)');
  const configured = db.prepare('SELECT 1 FROM workbench_example_setup WHERE plant=?');
  const markConfigured = db.prepare('INSERT INTO workbench_example_setup (plant) VALUES (?)');
  const exists = db.prepare('SELECT 1 FROM plants WHERE id=?');
  const hasOwnContribution = db.prepare(`SELECT player FROM activity WHERE seed=? AND player NOT GLOB 'example-*'
    UNION SELECT player FROM watering WHERE plant=? AND player NOT GLOB 'example-*'
    UNION SELECT player FROM comments WHERE seed=? AND player NOT GLOB 'example-*'`);
  const clear = [
    db.prepare("DELETE FROM comments WHERE seed=? AND player GLOB 'example-*'"),
    db.prepare("DELETE FROM watering WHERE plant=? AND player GLOB 'example-*'"),
    db.prepare("DELETE FROM activity WHERE seed=? AND player GLOB 'example-*'"),
  ];
  const resident = db.prepare('INSERT OR IGNORE INTO residents(player,island) VALUES (?,?)');
  const plant = db.prepare(`INSERT INTO plants (id,owner,island,plot,title,idea,pdf,planted_at,x,z,question)
    VALUES (?,?,?,(SELECT COALESCE(MAX(plot),-1)+1 FROM plants WHERE island=?),?,?,?,?,?,?,?)`);
  const placement = db.prepare('INSERT INTO placements (seed,island,x,z,emblem_yaw) VALUES (?,?,?,?,?)');
  const islandPlacements = db.prepare('SELECT x,z FROM placements WHERE island=?');
  const placementIslands = db.prepare('SELECT island FROM placements WHERE seed=?');
  const legacyOrigins = db.prepare(`SELECT p.id,p.island FROM plants p JOIN placements s
    ON s.seed=p.id AND s.island=p.island WHERE p.owner GLOB 'example-resident-*'`)
    .all().filter(({id}) => isExamplePlant(id));
  const correctOrigin = db.prepare(`UPDATE plants SET owner=?,island=?,x=NULL,z=NULL,
    plot=(SELECT COALESCE(MAX(plot),-1)+1 FROM plants WHERE island=?) WHERE id=?`);
  const comment = db.prepare('INSERT INTO comments (seed,player,island,body,created,reply_to) VALUES (?,?,?,?,?,?)');
  const activity = db.prepare('INSERT INTO activity (seed,player,island,kind) VALUES (?,?,?,?)');
  const water = db.prepare('INSERT INTO watering (plant,player) VALUES (?,?)');
  const lastActivity = db.prepare(`INSERT INTO plant_activity (plant,last_activity) VALUES (?,?)
    ON CONFLICT(plant) DO UPDATE SET last_activity=excluded.last_activity`);
  const now = Date.now();
  const day = 86_400_000;

  const pending = examples.flatMap((example, island) => {
    const id = examplePlantId(island);
    if (configured.get(id)) return [];
    const point = specimenPoint(island);
    if (!point) throw new Error('No valid sample plant location on island ' + island);
    return [{...example, id, island, point, profile: featuredProgress[island]}];
  });
  for (const [island, topics] of sceneryTopics.entries()) {
    if (topics.every((_, index) => configured.get(sceneryPlantId(island, index)))) continue;
    const points = sceneryPlantPoints(island);
    for (const [index, point] of points.entries()) {
      const id = sceneryPlantId(island, index);
      if (configured.get(id)) continue;
      const [title, idea, question, firstReply] = topics[index];
      pending.push({id, island, point, title, idea, question, profile: sceneryProgress[island][index],
        discussion: [firstReply]});
    }
  }
  for (const [island, topics] of supplementalTopics.entries()) {
    if (topics.every((_, index) => configured.get(supplementalPlantId(island, index)))) continue;
    const occupied = [...islandPlacements.all(island),
      ...pending.filter(example => example.island === island).map(example => example.point)];
    for (const [index, [profile, title, idea, question, firstReply]] of topics.entries()) {
      const id = supplementalPlantId(island, index);
      if (configured.get(id)) continue;
      const point = specimenPoint(island, occupied);
      if (!point) throw new Error('No clear location for supplemental sample on island ' + island);
      occupied.push(point);
      pending.push({id, island, point, title, idea, question, profile, discussion: [firstReply]});
    }
  }
  if (!pending.length && !legacyOrigins.length) return;

  db.exec('BEGIN');
  try {
    for (let island = 0; island < examples.length; island++) resident.run('example-resident-' + island, island);
    for (let index = 0; index < 6; index++) resident.run('example-peer-' + index, index % examples.length);
    // Each fixture represents a placement of a seed from another island. Leave
    // the legacy coordinates null so startup cannot synthesize an origin placement.
    for (const {id, island} of legacyOrigins) {
      const occupied = placementIslands.all(id).map(row => row.island);
      const origin = sampleOrigin(id, island, occupied);
      if (origin !== undefined) correctOrigin.run('example-resident-' + origin, origin, origin, id);
    }
    for (const {id, island, point, title, idea, question, discussion, profile} of pending) {
      markConfigured.run(id);
      if (hasOwnContribution.get(id, id, id)) continue;

      const progress = progressProfiles[profile];
      const activityDate = now-progress.inactiveDays*day;
      const plantedDate = new Date(activityDate-progress.comments*day).toISOString();
      if (exists.get(id)) {
        for (const clearSampleRows of clear) clearSampleRows.run(id);
      } else {
        const origin = sampleOrigin(id, island);
        const owner = 'example-resident-' + origin;
        plant.run(id, owner, origin, origin, title, idea, Buffer.alloc(0), plantedDate, null, null, question);
        placement.run(id, island, point.x, point.z, point.view ? -point.view.yaw : null);
      }

      let root = null;
      const messages = [...discussion, ...extraReplies].slice(0, progress.comments);
      for (const [index, body] of messages.entries()) {
        const peer = index % 6;
        const authorIsland = peer % examples.length;
        const author = 'example-peer-' + peer;
        const date = new Date(activityDate-(messages.length-1-index)*day).toISOString();
        const entry = comment.run(id, author, authorIsland, body, date, root);
        root ??= Number(entry.lastInsertRowid);
        activity.run(id, author, authorIsland, 'comment');
        if (index < progress.water) water.run(id, author);
      }
      lastActivity.run(id, activityDate);
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

// Restore the fictional baseline while preserving placements and other residents' contributions.
export function resetResidentExamples(db, player) {
  const samples = examples.map((_, island) => [examplePlantId(island), featuredProgress[island]]);
  for (const [island, profiles] of sceneryProgress.entries()) {
    profiles.forEach((profile, index) => samples.push([sceneryPlantId(island, index), profile]));
  }
  for (const [island, topics] of supplementalTopics.entries()) {
    topics.forEach(([profile], index) => samples.push([supplementalPlantId(island, index), profile]));
  }
  const clearNotices = db.prepare(`DELETE FROM notifications WHERE plant=? AND comment IN (
    SELECT id FROM comments WHERE seed=? AND player=?)`);
  const preserveReplies = db.prepare(`UPDATE comments SET reply_to=NULL WHERE seed=? AND player<>?
    AND reply_to IN (SELECT id FROM comments WHERE seed=? AND player=?)`);
  const clear = [
    db.prepare('DELETE FROM comments WHERE seed=? AND player=?'),
    db.prepare('DELETE FROM watering WHERE plant=? AND player=?'),
    db.prepare('DELETE FROM activity WHERE seed=? AND player=?'),
    db.prepare('DELETE FROM follows WHERE seed=? AND player=?'),
    db.prepare('DELETE FROM followed_seen WHERE seed=? AND player=?'),
    db.prepare('DELETE FROM access_credits WHERE plant=? AND player=?'),
  ];
  const otherContributors = db.prepare(`SELECT player FROM activity WHERE seed=? AND player NOT GLOB 'example-*'
    UNION SELECT player FROM watering WHERE plant=? AND player NOT GLOB 'example-*'
    UNION SELECT player FROM comments WHERE seed=? AND player NOT GLOB 'example-*'`);
  const restoreClock = db.prepare('UPDATE plant_activity SET last_activity=? WHERE plant=?');
  const now = Date.now();

  db.exec('BEGIN');
  try {
    for (const [id, profile] of samples) {
      clearNotices.run(id, id, player);
      preserveReplies.run(id, player, id, player);
      for (const statement of clear) statement.run(id, player);
      if (!otherContributors.get(id, id, id)) {
        restoreClock.run(now-progressProfiles[profile].inactiveDays*86_400_000, id);
      }
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
