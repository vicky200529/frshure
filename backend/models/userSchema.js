import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    password: { type: String, required: true, minlength: 6 }, 

    profilePhoto: String,
    headline: String,
    bio: String,
    education: [
      {
        institution: String,
        degree: String,
        field: String,
        startYear: String,
        endYear: String,
        isCurrentlyStudying: Boolean,
        grade: String,
        achievements: String,
      },
    ],
    skills: [String],
    assessmentResults: { type: Object, default: {} },
    experience: [
      {
        type: { type: String },
        title: String,
        company: String,
        location: String,
        startDate: Date,
        endDate: Date,
        isCurrentRole: Boolean,
        description: String,
        keyAchievements: String,
        skillsUsed: [String],
        portfolioLinks: [String],
      },
    ],
    availability: {
      workType: String,
      hoursPerWeek: String,
      preferredShift: String,
      remoteWork: Boolean,
    },
    aspirations: {
      longTermVision: String,
    },
  },
  { timestamps: true }
);


userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});


userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("user", userSchema);
export default User;
