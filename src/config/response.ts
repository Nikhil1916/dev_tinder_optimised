const RESPONSE = {
    SUCCESS_CREATE: {
        STATUS: 201,
    },
    SUCCESS: {
        STATUS: 200,
        MESSAGE: "SUCCESS"
    },
    INVALID: {
        TYPE: "FIELD_INVALID",
        MESSAGE:"The value of the field is invalid"
    },
    REQUIRED: {
        STATUS: 400,
        TYPE: "FIELD_REQUIRED",
        MESSAGE: "This action required the field to be specified"
    }
}