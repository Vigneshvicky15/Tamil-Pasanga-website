export function validateBooking(values) {
  const errors = {};

  if (!values.name?.trim()) {
    errors.name = "Name is required";
  }

  if (!values.phone?.trim()) {
    errors.phone = "Phone number is required";
  } else if (!/^[0-9+\-\s]{8,15}$/.test(values.phone.trim())) {
    errors.phone = "Enter a valid phone number";
  }

  if (!values.email?.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email";
  }

  if (!values.fromArea?.trim()) {
    errors.fromArea = "From area is required";
  }

  if (!values.toArea?.trim()) {
    errors.toArea = "To area is required";
  }

  if (!values.moveDate?.trim()) {
    errors.moveDate = "Preferred moving date is required";
  }

  if (!values.houseSize?.trim()) {
    errors.houseSize = "Please select house size";
  }

  return errors;
}

