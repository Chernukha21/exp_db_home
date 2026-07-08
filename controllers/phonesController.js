import { Phone } from "../model/phonesModel.js";

export async function getPhones(req, res) {
  try {
    const phones = await Phone.getAll(req.pagination);
    return res.status(200).send(phones);
  } catch (err) {
    return res.status(500).send({
      message: err.message,
    });
  }
}

export async function createPhone(req, res) {
  try {
    const newPhone = await Phone.create(req.body);

    return res.status(201).json(newPhone);
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
}
export async function getPhoneById(req, res) {
  const { id } = req.params;

  try {
    const phone = await Phone.getById(id);

    if (!phone) {
      return res.status(404).json({
        message: "Phone not found",
      });
    }

    return res.status(200).json(phone);
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
}
export async function updatePhoneById(req, res) {
  const { id } = req.params;

  try {
    const updatedPhone = await Phone.updateById(id, req.body);

    if (!updatedPhone) {
      return res.status(404).json({
        message: "Phone not found",
      });
    }

    return res.status(200).json({
      phone: updatedPhone,
      message: "Phone updated successfully",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
}

export async function deletePhoneById(req, res) {
  const { id } = req.params;
  try {
    const deletedPhone = await Phone.deleteById(id);
    if (!deletedPhone) {
      return res.status(404).send({
        message: "Phone not found",
      });
    }
    return res.status(200).json({
      message: "Phone deleted successfully",
      phone: deletedPhone,
    });
  } catch (err) {
    return res.status(500).send({
      message: err.message,
    });
  }
}

export async function getPhonesByUserId(req, res) {
  const { id } = req.params;
  const { brand, startDate, endDate } = req.query;

  try {
    const phones = await Phone.getPhonesByUserId(id, {
      brand,
      startDate,
      endDate,
    });

    return res.status(200).json(phones);
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
}
