const aiTools = require(`./aiTools.model`);

// get all card
exports.getAiToolsController = async (req, res) => {
  try {
    console.log("inside ");
    
    const tools = await aiTools.find();
    console.log(tools);
    res.status(200).json(tools);
  } catch (err) {
    res.status(404).json(err) 
  }
};
