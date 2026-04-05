const ChatQuery = require('../models/ChatQuery');

exports.getPendingQueue = async (req, res, next) => {
  try {
    // Fetch queries awaiting clinical review. Sort emergencies to the top.
    const queue = await ChatQuery.find({ status: 'pending_verification' })
      .sort({ isEmergency: -1, createdAt: 1 });

    res.status(200).json({ success: true, data: queue });
  } catch (error) {
    next(error);
  }
};

exports.verifyDraft = async (req, res, next) => {
  try {
    const { queryId, action, doctorNote, overrideDiagnosis } = req.body;
    const doctorId = req.user.id;

    if (!['verified', 'rejected'].includes(action)) {
      return res.status(400).json({ error: 'Action must be verified or rejected' });
    }

    const updatePayload = {
      status: action,
      doctorNote,
      verifiedBy: doctorId,
      $push: {
        auditLogs: {
          action: `DOCTOR_${action.toUpperCase()}`,
          userId: doctorId,
          notes: doctorNote || 'No notes provided'
        }
      }
    };

    if (overrideDiagnosis) {
      updatePayload['aiDraft.diagnosis'] = overrideDiagnosis;
    }

    const updatedQuery = await ChatQuery.findByIdAndUpdate(queryId, updatePayload, { new: true });

    res.status(200).json({
      success: true,
      message: `Query ${action} successfully.`,
      data: updatedQuery
    });
  } catch (error) {
    next(error);
  }
};
