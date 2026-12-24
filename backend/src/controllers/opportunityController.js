const Opportunity = require('../models/Opportunity');
const Placement = require('../models/Placement');
const { cleanText } = require('../utils/validation');
const { opportunityError, opportunityUpdate, validatePlacement } = require('../utils/work');

async function listOpportunities(req, res) {
  const filter = { status: 'published', closesAt: { $gt: new Date() } };
  const skillId = cleanText(req.query.skillId, 64);
  if (skillId) filter.skillId = skillId;
  const listings = await Opportunity.find(filter).sort({ createdAt: -1 }).limit(60);
  res.json({
    // An explicit list of public fields: verification notes stay internal.
    opportunities: listings.map((item) => ({
      id: item._id,
      title: item.title,
      employer: item.employer,
      description: item.description,
      skillId: item.skillId,
      type: item.engagementType,
      pay: item.pay,
      location: item.location,
      applyUrl: item.applyUrl,
      applyEmail: item.applyEmail,
      closesAt: item.closesAt,
    })),
  });
}

// ── Administrator ────────────────────────────────────────────────────────────

async function listAllOpportunities(req, res) {
  res.json({ opportunities: await Opportunity.find().sort({ createdAt: -1 }) });
}

async function saveOpportunity(listing, req, res, successStatus) {
  listing.set(opportunityUpdate(req.body));
  const error = opportunityError(listing);
  if (error) return res.status(400).json({ message: error });
  await listing.save();
  res.status(successStatus).json({ opportunity: listing });
}

async function createOpportunity(req, res) {
  return saveOpportunity(new Opportunity(), req, res, 201);
}

async function updateOpportunity(req, res) {
  const listing = await Opportunity.findById(req.params.id);
  if (!listing) return res.status(404).json({ message: 'Listing not found.' });
  return saveOpportunity(listing, req, res, 200);
}

async function listPlacements(req, res) {
  res.json({ placements: await Placement.find().sort({ startedAt: -1 }) });
}

async function createPlacement(req, res) {
  const validated = validatePlacement(req.body);
  if (validated.error) return res.status(400).json({ message: validated.error });
  const placement = await Placement.create({ ...validated.data, consentAt: new Date() });
  res.status(201).json({ placement });
}

async function deletePlacement(req, res) {
  const placement = await Placement.findByIdAndDelete(req.params.id);
  if (!placement) return res.status(404).json({ message: 'Placement not found.' });
  res.json({ deleted: true });
}

module.exports = {
  createOpportunity,
  createPlacement,
  deletePlacement,
  listAllOpportunities,
  listOpportunities,
  listPlacements,
  updateOpportunity,
};
