const mongoose = require('mongoose');
const { attachAppwriteMirror } = require('../utils/appwriteMirrorHooks');
const bcrypt = require('bcryptjs');

const portfolioSchema = new mongoose.Schema(
  {
    headline: String,
    summary: String,
    skills: [String],
    highlights: [String],
    generatedAt: Date,
  },
  { _id: false }
);

const quizAttemptSchema = new mongoose.Schema(
  {
    lessonId: String,
    score: Number,
    total: Number,
    attemptedAt: Date,
  },
  { _id: false }
);

// A learner's own practice in one lesson: their task answer and the option they chose.
const lessonWorkSchema = new mongoose.Schema(
  {
    lessonId: String,
    task: { type: String, default: '' },
    choice: { type: Number, default: null },
    updatedAt: Date,
  },
  { _id: false }
);

const courseProgressSchema = new mongoose.Schema(
  {
    courseId: String,
    completedLessons: [String],
    quizAttempts: [quizAttemptSchema],
    lessonWork: [lessonWorkSchema],
    updatedAt: Date,
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    phone: { type: String, default: null, trim: true },
    track: { type: String, default: null },
    trafficSource: { type: String, default: null, maxlength: 80 },
    activeCourseId: { type: String, default: null },
    isPremium: { type: Boolean, default: false },
    premiumExpiresAt: { type: Date, default: null },
    // Archived trial dates remain readable for legacy records but never grant access.
    trialExpiresAt: { type: Date, default: null },
    scholarship: { type: String, enum: ['none', 'limited', 'full'], default: 'none' },
    portfolio: { type: portfolioSchema, default: null },
    courseProgress: { type: [courseProgressSchema], default: [] },
    purchasedCourses: {
      type: [
        {
          courseId: { type: String, required: true },
          purchasedAt: { type: Date, default: Date.now },
          certificateId: { type: String, default: null },
        },
      ],
      default: [],
    },
    resetPasswordToken: { type: String, default: null },
    resetPasswordExpires: { type: Date, default: null },
    visitCount: { type: Number, default: 0 },
    totalMinutes: { type: Number, default: 0 },
    lastSeenAt: { type: Date, default: null },
  },
  { timestamps: true }
);

userSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.hasPremiumAccess = function hasPremiumAccess() {
  if (this.scholarship === 'full') return true;
  const now = new Date();
  return this.isPremium && (!this.premiumExpiresAt || this.premiumExpiresAt > now);
};

userSchema.methods.hasActiveAccess = function hasActiveAccess() {
  if (this.scholarship === 'limited' || this.scholarship === 'full') return true;
  return this.hasPremiumAccess();
};

userSchema.methods.toJSON = function toSafeJSON() {
  const obj = this.toObject();
  delete obj.password;
  delete obj.resetPasswordToken;
  delete obj.resetPasswordExpires;
  delete obj.trialExpiresAt;
  // Practice answers are only sent with the course they belong to.
  (obj.courseProgress || []).forEach((progress) => { delete progress.lessonWork; });
  return obj;
};

// Mirror every write to the Appwrite backup backend (no-op unless configured).
attachAppwriteMirror(userSchema, 'User');

module.exports = mongoose.model('User', userSchema);
