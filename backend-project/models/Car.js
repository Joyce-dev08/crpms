const mongoose = require('mongoose');

const carSchema = mongoose.Schema({
    plateNumber: {
        type: String,
        required: [true, 'Plate number is required'],
        unique: true,
        uppercase: true
    },
    type: {
        type: String,
        required: [true, 'Car type is required']
    },
    model: {
        type: String,
        required: [true, 'Model is required']
    },
    manufacturingYear: {
        type: Number,
        required: [true, 'Manufacturing year is required']
    },
    driverPhone: {
        type: String,
        required: [true, 'Driver phone is required'],
        match: [/^07[2389]\d{7}$/, 'Please enter a valid Rwandan phone number starting with 078, 079, 073, or 072']
    },
    mechanicName: {
        type: String,
        required: [true, 'Mechanic name is required'],
        validate: {
            validator: function(val) {
                if (!val || val.length < 3) return false;
                
                // 1. Reject more than 3 consecutive consonants (e.g. "hhgs")
                const consonants = /[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]{4,}/;
                if (consonants.test(val)) return false;

                // 2. Enforce at least one vowel
                const hasVowels = /[aeiouyAEIOUY]/.test(val);
                if (!hasVowels) return false;

                // 3. Reject 3 repeating letters in a row (e.g. "aaa")
                const repeating = /(.)\1\1/;
                if (repeating.test(val)) return false;

                // 4. Reject standard keyboard row mashing
                const mashPatterns = /(asdf|qwer|zxcv|sdfg|dfgh|fghj|ghjk|hjkl|jklm)/i;
                if (mashPatterns.test(val)) return false;

                // 5. Only allow alphabetic characters, spaces, and standard hyphens/dots
                const onlyLetters = /^[a-zA-Z\s.-]+$/;
                return onlyLetters.test(val);
            },
            message: 'Mechanic name must be a valid human name, no random mashed letters allowed.'
        }
    }
}, {
    timestamps: true
});

const Car = mongoose.model('Car', carSchema);

module.exports = Car;
