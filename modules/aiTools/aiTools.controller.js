const aiTools = require(`./aiTools.model`);

// get all card
exports.getAiToolsController = async (req, res) => {
  try {
    console.log("inside ");

    const tools = await aiTools.find();
    console.log(tools);
    res.status(200).json(tools);
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to get AI Tools",
      error: err.message,
    });
  }
};

// add AI cards
exports.addAiToolsController = async (req, res) => {
  const {
    title,
    subtitle,
    tags,
    description,
    detailedDescription,
    features,
    footer,
  } = req.body;
  try {
    const newTool = new aiTools({
      title,
      subtitle,
      tags,
      description,
      detailedDescription,
      features,
      footer,
    });
    await newTool.save();
    res.status(200).json(newTool);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add AI Tool",
      error: error.message,
    });
  }
};
// delete AiTool
exports.deleteAiToolsController = async (req, res) => {
  try {
    const { id } = req.params;
    const tool = await aiTools.findByIdAndDelete(id);
    if (!tool) {
      return res.status(404).json({
        success: false,
        message: "AI Tool not found",
      });
    }
    res.status(200).json({
      success: true,
      message: `deleted successfully`,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete AI Tool",
      error: error.message,
    });
  }
};
