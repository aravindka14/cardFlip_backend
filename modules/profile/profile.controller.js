const Profile = require("./profile.model");

// get  profile by user id
exports.getProfileController = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      user_id: req.userId,
    }).select("-user_id -__v");
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json(profile);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get profile",
      error: error.message,
    });
  }
};

// create profile
exports.createProfileController = async (req, res) => {
  try {
    const { name, lastName, Dob, age, gender, designation, bio } = req.body;
    const profile = new Profile({
      user_id: req.userId,
      name,
      lastName,
      Dob,
      age,
      gender,
      designation,
      bio,
      userImg: req.file?.path,
    });
    await profile.save();
    res.status(201).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create profile",
      error: error.message,
    });
  }
};

// update profile
exports.updateProfileController = async (req, res) => {
  try {
    const { name, lastName, Dob, age, gender, designation, bio } = req.body;
    const updateData = {
      name,
      lastName,
      Dob,
      age,
      gender,
      designation,
      bio,
    };

    if (req.file) {
      updateData.userImg = req.file.path;
    }

    const profile = await Profile.findOneAndUpdate(
      { user_id: req.userId },
      updateData,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update profile",
      error: error.message,
    });
  }
};
