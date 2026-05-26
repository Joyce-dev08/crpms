const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); // Pure JS module to prevent Win32 build crashes

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        unique: true,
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

                // 5. Only allow standard letters and numbers
                const allowedChars = /^[a-zA-Z0-9_\s-]+$/;
                return allowedChars.test(val);
            },
            message: 'Username cannot be random mashed letters. Please enter a valid name.'
        }
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    },
    role: {
        type: String,
        enum: ['admin', 'user', 'staff'],
        default: 'user'
    }
}, {
    timestamps: true
});

userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
module.exports = User;
