import userModel from "../models/userModel.js";
import appointmentModel from "../models/appointmentsModel.js";
import doctorModel from "../models/doctorModel.js";
import bcrypt from "bcryptjs";
import JWT from "jsonwebtoken";

// ================= REGISTER =================
export const userRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).send({
        success: false,
        message: "Please Provide All Fields",
      });
    }

    // Check Existing User
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(409).send({
        success: false,
        message: "User Already Exists",
      });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Save User
    const user = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).send({
      success: true,
      message: "Register Successfully",
      user,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Something Went Wrong",
      error,
    });
  }
};

// ================= LOGIN =================
export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).send({
        success: false,
        message: "Please Provide Email & Password",
      });
    }

    // Find User
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User Not Found",
      });
    }

    // Compare Password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).send({
        success: false,
        message: "Invalid Credentials",
      });
    }

    // JWT Token
    const token = JWT.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "24d" }
    );

    user.password = undefined;

    res.status(200).send({
      success: true,
      message: "Login Successfully",
      token,
      user,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Something Went Wrong",
      error,
    });
  }
};

// ================= UPDATE USER =================
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(404).send({
        success: false,
        message: "User Id Not Found",
      });
    }

    const { name, phone, dob, gender, address } = req.body;

    const photoToBase64 =
      req.file && req.file.buffer.toString("base64");

    const user = await userModel.findByIdAndUpdate(
      id,
      {
        $set: {
          name,
          phone,
          dob,
          gender,
          address,
          image: photoToBase64,
        },
      },
      { new: true }
    );

    res.status(200).send({
      success: true,
      message: "Profile Updated Successfully",
      user,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Something Went Wrong",
      error,
    });
  }
};

// ================= UPDATE PASSWORD =================
export const updatePassword = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(404).send({
        success: false,
        message: "User Id Not Found",
      });
    }

    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).send({
        success: false,
        message: "Please Provide Old & New Password",
      });
    }

    const user = await userModel.findById(id);

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User Not Found",
      });
    }

    // 🔽 Debug logs
    console.log("User ID:", id);
    console.log("Old Password Entered:", oldPassword);
    console.log("Password From DB:", user.password);

    const isMatch = await bcrypt.compare(
      oldPassword,
      user.password
    );

    console.log("Password Match:", isMatch);

    if (!isMatch) {
      return res.status(401).send({
        success: false,
        message: "Incorrect Old Password",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;

    await user.save();

    res.status(200).send({
      success: true,
      message: "Password Updated Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error In Update Password API",
      error,
    });
  }
};
//GET ALL USERS
export const getALLUSERS =async (req,res) =>{
  try{
     const users =await userModel.find({})
     res.status(200).send({
      message:"All users",
      totalCount:users.length,
      users,
     })
  }catch (error){
    console.log(error);
    res.status(500).send({
      success:false,
      message:"Error In get All Users API",
      error,
    })
  }
}

//GET USERS DETAILS &  appointment details
export const getUserDetails = async (req,res) =>{
  try {
    const {id} =req.params
    if(!id){
      return res.status(404).send({
        success:false,
        message:'please provide user id'
      })
    }
    const user = await userModel.findById(id)
    if(!user){
       return res.status(404).send({
        success:false,
        message:'no user found with this id'
    })
  } 

 //find appointment
const appointments = await appointmentModel.find({userId:user?._id})
res.status(200).send({
  success:true,
  message:"Details Fetched Successfully",
  user,
  appointments,
})
}catch(error){
    console.log(error);
    res.status(500).send({
      success:false,
      message:"Error In get users details API",
      error,
    })
  }
}

//GET STATS
export const getStats = async (req, res) => {
  try {
    const users = await userModel.find();
    const doctors = await doctorModel.find();
    const appointments = await appointmentModel.aggregate([
      { $group: { _id: null, totalEarning: { $sum: {$toDouble:"$amount"} } } },
    ]);

    const total =
      appointments.length > 0 ? appointments[0].totalEarning : 0;

    res.status(200).send({
      success: true,
      message: "All Stats",
      stats:{
      totalUsers: users.length,
      totalDoctors: doctors.length,
      earning: total,
   } });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in get all stats API",
      error,
    });
  }
}

export const getLoginUser =async (req,res) =>{
  try{
     const { id } = req.params;

if (!id) {
  return res.status(404).send({
    success: false,
    message: "Please provide user id",
  });
}

const user = await userModel.findById(id);

if (!user) {
  return res.status(404).send({
    success: false,
    message: "no user found",
  });
}

res.status(200).send({
  success: true,
  message: "login user details",
  totalCount: user.length,
  user,
});
  }catch (error){
    console.log(error);
    res.status(500).send({
      success:false,
      message:"Error In get All Users API",
      error,
    })
  }
}
