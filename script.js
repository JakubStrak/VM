// Tab switching
function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    const btns = document.querySelectorAll('.tab-btn');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    btns.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(`${tabName}-tab`).classList.add('active');
    event.target.classList.add('active');
}

// Update slider values
function updateValue(id) {
    const element = document.getElementById(id);
    const valueElement = document.getElementById(`${id}-value`);
    valueElement.textContent = element.value;
}

// BMR Calculation (Mifflin-St Jeor Equation)
function calculateBMR() {
    const sex = document.querySelector('input[name="sex"]:checked').value;
    const age = parseInt(document.getElementById('age').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const activityLevel = document.getElementById('activity').value;
    const goal = document.getElementById('goal').value;
    
    // Calculate BMR
    let bmr;
    if (sex === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
    
    // Activity multipliers
    const activityMultipliers = {
        'sedentary': 1.2,
        'light': 1.375,
        'moderate': 1.55,
        'active': 1.725,
        'athlete': 1.9
    };
    
    const tdee = bmr * activityMultipliers[activityLevel];
    
    // Adjust calories based on goal
    let targetCalories;
    if (goal === 'loss') {
        targetCalories = tdee - 500; // 500 cal deficit
    } else if (goal === 'gain') {
        targetCalories = tdee + 300; // 300 cal surplus
    } else {
        targetCalories = tdee;
    }
    
    // Macro ratios based on activity level
    let proteinRatio, fatsRatio, carbsRatio, proteinPerKg, macroNote;
    
    switch(activityLevel) {
        case 'sedentary':
            proteinPerKg = 1.2;
            fatsRatio = 0.30;
            macroNote = 'Lower carbs for sedentary lifestyle';
            break;
        case 'light':
            proteinPerKg = 1.4;
            fatsRatio = 0.28;
            macroNote = 'Balanced macros for light activity';
            break;
        case 'moderate':
            proteinPerKg = 1.6;
            fatsRatio = 0.25;
            macroNote = 'Moderate protein for regular training';
            break;
        case 'active':
            proteinPerKg = 1.8;
            fatsRatio = 0.25;
            macroNote = 'Higher protein for intense training';
            break;
        case 'athlete':
            proteinPerKg = 2.0;
            fatsRatio = 0.25;
            macroNote = 'High protein for athletes and bodybuilders';
            break;
    }
    
    // Calculate protein based on body weight
    const proteinGrams = weight * proteinPerKg;
    const proteinCals = proteinGrams * 4;
    
    // Calculate fats
    const fatsCals = targetCalories * fatsRatio;
    const fatsGrams = fatsCals / 9;
    
    // Remaining calories go to carbs
    const carbsCals = targetCalories - proteinCals - fatsCals;
    const carbsGrams = carbsCals / 4;
    
    // Calculate percentages for display
    const proteinPercent = Math.round((proteinCals / targetCalories) * 100);
    const fatsPercent = Math.round((fatsCals / targetCalories) * 100);
    const carbsPercent = Math.round((carbsCals / targetCalories) * 100);
    
    // Calculate BMI
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    // Determine BMI category
    let bmiCategory;
    if (bmi < 18.5) {
        bmiCategory = 'Underweight';
    } else if (bmi < 25) {
        bmiCategory = 'Normal weight';
    } else if (bmi < 30) {
        bmiCategory = 'Overweight';
    } else {
        bmiCategory = 'Obese';
    }
    
    // Calculate water intake
    // Base formula: 30-35ml per kg of body weight, adjusted for activity level
    let waterPerKg;
    switch(activityLevel) {
        case 'sedentary':
            waterPerKg = 30;
            break;
        case 'light':
            waterPerKg = 33;
            break;
        case 'moderate':
            waterPerKg = 35;
            break;
        case 'active':
            waterPerKg = 38;
            break;
        case 'athlete':
            waterPerKg = 40;
            break;
    }
    
    const waterIntakeMl = weight * waterPerKg;
    const waterIntakeLiters = (waterIntakeMl / 1000).toFixed(1);
    const waterIntakeCups = Math.round(waterIntakeMl / 240); // 240ml per cup
    
    // Calculate calorie difference
    const calorieDiff = Math.round(targetCalories - tdee);
    let diffText = '';
    if (goal === 'loss') {
        diffText = `${Math.abs(calorieDiff)} calorie deficit for weight loss`;
    } else if (goal === 'gain') {
        diffText = `+${calorieDiff} calorie surplus for muscle gain`;
    } else {
        diffText = 'Maintenance calories (no deficit/surplus)';
    }
    
    // Display results
    document.getElementById('bmr-result').textContent = `${Math.round(bmr)} kcal/day`;
    document.getElementById('bmi-result').textContent = bmi.toFixed(1);
    document.getElementById('bmi-category').textContent = bmiCategory;
    document.getElementById('water-intake').textContent = `${waterIntakeLiters} liters (${waterIntakeCups} cups)`;
    document.getElementById('tdee-result').textContent = `${Math.round(tdee)} kcal/day`;
    document.getElementById('target-calories').textContent = `${Math.round(targetCalories)} kcal/day`;
    document.getElementById('calorie-diff').textContent = diffText;
    document.getElementById('protein-result').textContent = `${Math.round(proteinGrams)}g (${proteinPercent}% - ${Math.round(proteinCals)} kcal)`;
    document.getElementById('fats-result').textContent = `${Math.round(fatsGrams)}g (${fatsPercent}% - ${Math.round(fatsCals)} kcal)`;
    document.getElementById('carbs-result').textContent = `${Math.round(carbsGrams)}g (${carbsPercent}% - ${Math.round(carbsCals)} kcal)`;
    document.getElementById('macro-note').textContent = macroNote;
    
    document.getElementById('bmr-results').classList.remove('hidden');
}

// Body Fat Calculation (Navy Method)
function calculateBodyFat() {
    const sex = document.querySelector('input[name="bf-sex"]:checked').value;
    const weight = parseFloat(document.getElementById('bf-weight').value);
    const height = parseFloat(document.getElementById('bf-height').value);
    const neck = parseFloat(document.getElementById('neck').value);
    const waist = parseFloat(document.getElementById('waist').value);
    
    let bodyFatPercentage;
    
    if (sex === 'male') {
        // Navy formula for men: 495 / (1.0324 - 0.19077 * log10(waist - neck) + 0.15456 * log10(height)) - 450
        bodyFatPercentage = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450;
    } else {
        // Navy formula for women: 495 / (1.29579 - 0.35004 * log10(waist + hip - neck) + 0.22100 * log10(height)) - 450
        const hip = parseFloat(document.getElementById('hip').value);
        bodyFatPercentage = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height)) - 450;
    }
    
    const fatMass = (bodyFatPercentage / 100) * weight;
    const leanMass = weight - fatMass;
    
    // Determine category
    let category;
    if (sex === 'male') {
        if (bodyFatPercentage < 6) category = 'Essential Fat';
        else if (bodyFatPercentage < 14) category = 'Athletes';
        else if (bodyFatPercentage < 18) category = 'Fitness';
        else if (bodyFatPercentage < 25) category = 'Average';
        else category = 'Obese';
    } else {
        if (bodyFatPercentage < 14) category = 'Essential Fat';
        else if (bodyFatPercentage < 21) category = 'Athletes';
        else if (bodyFatPercentage < 25) category = 'Fitness';
        else if (bodyFatPercentage < 32) category = 'Average';
        else category = 'Obese';
    }
    
    // Display results
    document.getElementById('bf-result').textContent = `${bodyFatPercentage.toFixed(1)}%`;
    document.getElementById('fat-mass-result').textContent = `${fatMass.toFixed(1)} kg`;
    document.getElementById('lean-mass-result').textContent = `${leanMass.toFixed(1)} kg`;
    document.getElementById('bf-category').textContent = category;
    
    document.getElementById('bf-results').classList.remove('hidden');
}

// Toggle hip measurement for females
document.querySelectorAll('input[name="bf-sex"]').forEach(radio => {
    radio.addEventListener('change', function() {
        const hipGroup = document.getElementById('hip-group');
        if (this.value === 'female') {
            hipGroup.style.display = 'block';
        } else {
            hipGroup.style.display = 'none';
        }
    });
});

// Initialize hip visibility
document.getElementById('hip-group').style.display = 'none';

// Firebase Authentication Functions
function showAuthModal() {
    document.getElementById('auth-modal').classList.remove('hidden');
}

function closeAuthModal() {
    document.getElementById('auth-modal').classList.add('hidden');
    document.getElementById('auth-error').textContent = '';
}

async function signUp() {
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;
    
    try {
        await window.createUserWithEmailAndPassword(window.firebaseAuth, email, password);
        closeAuthModal();
        alert('Account created successfully!');
    } catch (error) {
        document.getElementById('auth-error').textContent = error.message;
    }
}

async function login() {
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;
    
    try {
        await window.signInWithEmailAndPassword(window.firebaseAuth, email, password);
        closeAuthModal();
    } catch (error) {
        document.getElementById('auth-error').textContent = error.message;
    }
}

async function logout() {
    try {
        await window.signOut(window.firebaseAuth);
    } catch (error) {
        alert('Logout failed: ' + error.message);
    }
}

// Save data to Firebase
function saveUserData() {
    const user = window.firebaseAuth.currentUser;
    if (!user) return;
    
    const userData = {
        bmr: {
            sex: document.querySelector('input[name="sex"]:checked').value,
            age: document.getElementById('age').value,
            weight: document.getElementById('weight').value,
            height: document.getElementById('height').value,
            activity: document.getElementById('activity').value,
            goal: document.getElementById('goal').value
        },
        bodyFat: {
            sex: document.querySelector('input[name="bf-sex"]:checked').value,
            age: document.getElementById('bf-age').value,
            weight: document.getElementById('bf-weight').value,
            height: document.getElementById('bf-height').value,
            neck: document.getElementById('neck').value,
            waist: document.getElementById('waist').value,
            hip: document.getElementById('hip').value
        },
        lastUpdated: new Date().toISOString()
    };
    
    const userRef = window.firebaseRef(window.firebaseDatabase, 'users/' + user.uid);
    window.firebaseSet(userRef, userData)
        .then(() => console.log('Data saved to Firebase'))
        .catch(error => console.error('Save failed:', error));
}

// Load data from Firebase
function loadUserData(userId) {
    const userRef = window.firebaseRef(window.firebaseDatabase, 'users/' + userId);
    
    window.firebaseGet(userRef).then((snapshot) => {
        if (snapshot.exists()) {
            const data = snapshot.val();
            
            // Load BMR data
            if (data.bmr) {
                document.querySelector(`input[name="sex"][value="${data.bmr.sex}"]`).checked = true;
                document.getElementById('age').value = data.bmr.age;
                document.getElementById('weight').value = data.bmr.weight;
                document.getElementById('height').value = data.bmr.height;
                document.getElementById('activity').value = data.bmr.activity;
                document.getElementById('goal').value = data.bmr.goal;
                
                updateValue('age');
                updateValue('weight');
                updateValue('height');
            }
            
            // Load Body Fat data
            if (data.bodyFat) {
                document.querySelector(`input[name="bf-sex"][value="${data.bodyFat.sex}"]`).checked = true;
                document.getElementById('bf-age').value = data.bodyFat.age;
                document.getElementById('bf-weight').value = data.bodyFat.weight;
                document.getElementById('bf-height').value = data.bodyFat.height;
                document.getElementById('neck').value = data.bodyFat.neck;
                document.getElementById('waist').value = data.bodyFat.waist;
                document.getElementById('hip').value = data.bodyFat.hip;
                
                updateValue('bf-age');
                updateValue('bf-weight');
                updateValue('bf-height');
                updateValue('hip');
            }
            
            console.log('Data loaded from Firebase');
        }
    }).catch(error => console.error('Load failed:', error));
}

// Auto-save on input change
document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('change', () => {
            if (window.firebaseAuth && window.firebaseAuth.currentUser) {
                saveUserData();
            }
        });
    });
});
