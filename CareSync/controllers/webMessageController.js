import webmessageModel from "../models/webMessage.js";

// create message
export const createMessage = async (req, res) => {
  try {
    const { name, contact, message } = req.body;
    if (!name || !contact || !message) {
      return res.status(402).send({
        success: false,
        message: "Please provide All  Fields",
      });
    }
    const webMessage = new webmessageModel({ name, contact, message });
    webMessage.save();
    res.status(201).send({
      success: true,
      message: "Message Sent Successfully",
      webMessage,
    });

  } catch (error) {
    console.log (error);
    res.status(500).send({
      success: false,
      message: "Error In Web Message Api",
      error,
    });
  }
}

//getALL message
export const getAllMessages = async (req, res) => {
  try {
    const webMessages= await webmessageModel.find({})
      return res.status(402).send({
        success: false,
        message: "All web messages",
        total:webMessages.length,
        webMessages
      });
  } catch (error) {
    console.log (error);
    res.status(500).send({
      success: false,
      message: "Error In get all Web Message Api",
      error,
    });
  }
}

//delete message
export const deleteWebMessages = async (req, res) => {
  try {
    const {id} = req.params
     if(!id) {
        return res.status(404).send({
            success:false,
            message:'Please Provide message id'
        })
     }
     //find message
     const webMessage=await webmessageModel.findByIdAndDelete(id)
      res.status(201).send({
        success: false,
        message: "Message has been deleted",
      });
  } catch (error) {
    console.log (error);
    res.status(500).send({
      success: false,
      message: "Error In delete Web Message Api",
      error,
    });
  }
}


