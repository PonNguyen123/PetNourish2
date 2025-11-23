// --- Sample food data ------------------------------------

const FOOD_DATABASE = [
  {
    id: 'dog1',
  name: 'Gentle Stomach Care',
    brand: 'PetNourish Lab',
    species: ['dog'],
    age: ['puppy', 'adult'],
    healthTags: ['sensitive'],
    priceLevel: 'mid',
    proteinLevel: 'high',
    highlights: 'High-quality single-source protein with added prebiotics for digestion.',
    ingredients: 'Fresh chicken, brown rice, pumpkin, chicory root, salmon oil, vitamins & minerals.',
    baseScore: 82,
    emoji: '🐶'
  },
  {
    id: 'dog2',
    name: 'Lean & Light Formula',
    brand: 'GreenTail',
    species: ['dog'],
    age: ['adult', 'senior'],
    healthTags: ['weight'],
    priceLevel: 'mid',
    proteinLevel: 'moderate',
    highlights: 'Balanced calories with L-carnitine to support healthy weight.',
    ingredients: 'Turkey meal, oat groats, peas, flaxseed, beet pulp, vitamins & minerals.',
    baseScore: 79,
    emoji: '🥗'
  },
  {
    id: 'dog3',
    name: 'Grain-Free Energy Mix',
    brand: 'WildTrail',
    species: ['dog'],
    age: ['puppy', 'adult'],
    healthTags: ['allergy'],
    priceLevel: 'premium',
    proteinLevel: 'very-high',
    highlights: 'Grain-free formula for active dogs and sensitive skin.',
    ingredients: 'Deboned salmon, lentils, chickpeas, sweet potato, coconut oil, vitamins.',
    baseScore: 88,
    emoji: '🏃‍♂️'
  },
  {
    id: 'cat1',
    name: 'Indoor Balance Blend',
    brand: 'WhiskerLife',
    species: ['cat'],
    age: ['adult'],
    healthTags: ['weight'],
    priceLevel: 'mid',
    proteinLevel: 'moderate',
    highlights: 'Designed for indoor cats with controlled calories and hairball support.',
    ingredients: 'Chicken meal, rice, barley, beet pulp, fish oil, vitamins & minerals.',
    baseScore: 80,
    emoji: '🐱'
  },
  {
    id: 'cat2',
    name: 'Sensitive Skin & Coat',
    brand: 'SilkyPaws',
    species: ['cat'],
    age: ['adult', 'senior'],
    healthTags: ['sensitive'],
    priceLevel: 'premium',
    proteinLevel: 'high',
    highlights: 'Rich in omega-3 & 6 for shiny coat and gentle digestion.',
    ingredients: 'Fresh salmon, potato, pea protein, sunflower oil, flaxseed, vitamins.',
    baseScore: 86,
    emoji: '✨'
  },
  {
    id: 'cat3',
    name: 'Kind Start Kitten Formula',
    brand: 'TinyTails',
    species: ['cat'],
    age: ['puppy'],
    healthTags: ['none'],
    priceLevel: 'value',
    proteinLevel: 'high',
    highlights: 'Supports healthy growth with DHA and carefully balanced minerals.',
    ingredients: 'Chicken meal, corn, rice, fish meal, chicken fat, vitamins & minerals.',
    baseScore: 78,
    emoji: '🍼'
  }
];

// --- Sample sitter data (fictional) ----------------------

const SITTERS_DATABASE = [
  {
    id: 's1',
    name: 'Linh & Leo',
    emoji: '🏡',
    types: ['boarding'],
    rating: 4.9,
    distance: '1.2 km away',
    price: '$$ per night',
    pets: 'Small–medium dogs, indoor cats',
    note: 'Cosy apartment with balcony. Sends daily photo updates and short videos.'
  },
  {
    id: 's2',
    name: 'Minh (Home Visits)',
    emoji: '🚶‍♂️',
    types: ['home-visit'],
    rating: 4.8,
    distance: 'Within 5 km',
    price: '$ per visit',
    pets: 'All cats, calm dogs',
    note: 'Quick visits for feeding, litter, and short playtime. Good for shy animals.'
  },
  {
    id: 's3',
    name: 'Bao & Family',
    emoji: '👨‍👩‍👧‍👦',
    types: ['boarding'],
    rating: 4.7,
    distance: '3 km away',
    price: '$$$ per night',
    pets: 'Dogs that like kids',
    note: 'Family home with garden. Great for social, playful dogs who love company.'
  },
  {
    id: 's4',
    name: 'Trang the Vet Student',
    emoji: '🩺',
    types: ['home-visit', 'boarding'],
    rating: 5.0,
    distance: 'Nearby',
    price: '$$ per day',
    pets: 'Senior pets, meds required',
    note: 'Studying veterinary medicine; comfortable giving basic meds and monitoring.'
  }
];

// --- Sample local shops (fictional) ----------------------

const SHOPS_DATABASE = [
  {
    id: 'shop1',
    name: 'Happy Paws Mart',
    emoji: '🏬',
    distance: '1.2 km',
    areaHint: 'central',
    supportsSpecies: ['dog', 'cat'],
    baseSaleChance: 0.6
  },
  {
    id: 'shop2',
    name: 'Saigon Pet Foods',
    emoji: '🛒',
    distance: '2.8 km',
    areaHint: 'district hub',
    supportsSpecies: ['dog'],
    baseSaleChance: 0.5
  },
  {
    id: 'shop3',
    name: 'Whisker & Tail Corner',
    emoji: '🐾',
    distance: '4.5 km',
    areaHint: 'neighbourhood',
    supportsSpecies: ['cat'],
    baseSaleChance: 0.7
  },
  {
    id: 'shop4',
    name: 'VetPlus Supply',
    emoji: '🏥',
    distance: '4.9 km',
    areaHint: 'near vets',
    supportsSpecies: ['dog', 'cat'],
    baseSaleChance: 0.4
  }
];

// --- State ------------------------------------------------

let currentPetProfile = null;
let currentFoodSelection = null;
let currentRecommendations = [];
let compareSelection = [];
let currentUserContext = null;

// --- DOM references ---------------------------------------

const onboardingOverlay = document.getElementById('onboarding-overlay');
const onboardingForm = document.getElementById('onboarding-form');
const userGreeting = document.getElementById('user-greeting');

const petForm = document.getElementById('pet-form');
const submitBtn = document.getElementById('submit-btn');
const resultsSubtitle = document.getElementById('results-subtitle');
const recommendationsList = document.getElementById('recommendations-list');
const petSummaryPill = document.getElementById('pet-summary-pill');
const petSummaryText = document.getElementById('pet-summary-text');

const detailsPlaceholder = document.getElementById('details-placeholder');
const detailsContent = document.getElementById('details-content');
const detailName = document.getElementById('detail-name');
const detailBrand = document.getElementById('detail-brand');
const detailScoreText = document.getElementById('detail-score-text');
const detailTags = document.getElementById('detail-tags');
const detailHighlights = document.getElementById('detail-highlights');
const detailIngredients = document.getElementById('detail-ingredients');
const insightsList = document.getElementById('insights-list');

const feedWeightInput = document.getElementById('feed-weight');
const feedActivitySelect = document.getElementById('feed-activity');
const feedingOutput = document.getElementById('feeding-output');
const calculateBtn = document.getElementById('calculate-btn');

const themeToggle = document.getElementById('theme-toggle');
const savedPetsList = document.getElementById('saved-pets-list');
const sortBySelect = document.getElementById('sortBy');

const comparePanel = document.getElementById('compare-panel');
const compareGrid = document.getElementById('compare-grid');
const clearCompareBtn = document.getElementById('clear-compare');

const weightInput = document.getElementById('weight');
const weightError = document.getElementById('weight-error');
const toast = document.getElementById('toast');

// Reminders DOM references
const mealsPerDaySelect = document.getElementById('meals-per-day');
const buildScheduleBtn = document.getElementById('build-schedule');
const reminderOutput = document.getElementById('reminder-output');
const healthNotesInput = document.getElementById('health-notes');
const saveHealthNotesBtn = document.getElementById('save-health-notes');
const healthNotesDisplay = document.getElementById('health-notes-display');

// Sitters DOM references
const sittersTypeSelect = document.getElementById('sitters-type');
const sittersLocationInput = document.getElementById('sitters-location');
const sittersSearchBtn = document.getElementById('sitters-search-btn');
const sittersList = document.getElementById('sitters-list');

// Local Food Shop Lens DOM
const shopLocationInput = document.getElementById('shop-location');
const shopRadiusSelect = document.getElementById('shop-radius');
const shopsSearchBtn = document.getElementById('shops-search-btn');
const shopsMap = document.getElementById('shops-map');
const shopsList = document.getElementById('shops-list');
const favoritesListEl = document.getElementById('favorites-list');

// Account UI DOM
const accountBtn = document.getElementById('account-btn');
const accountMenu = document.getElementById('account-menu');
const switchUserBtn = document.getElementById('switch-user-btn');
const accountNameLabel = document.getElementById('account-name');
const accountMenuName = document.getElementById('account-menu-name');

// --- Helpers ----------------------------------------------

function collectPetProfile() {
  const petName = document.getElementById('petName').value.trim();
  const species = document.getElementById('species').value;
  const ageCategory = document.getElementById('ageCategory').value;
  const weight = parseFloat(document.getElementById('weight').value);
  const activity = document.getElementById('activity').value;
  const health = document.getElementById('health').value;
  const budget = document.getElementById('budget').value;

  return { petName, species, ageCategory, weight, activity, health, budget };
}

function validatePetProfile(profile) {
  let valid = true;

  if (!profile.weight || profile.weight <= 0) {
    if (weightError) weightError.hidden = false;
    if (weightInput) weightInput.classList.add('has-error');
    valid = false;
  } else {
    if (weightError) weightError.hidden = true;
    if (weightInput) weightInput.classList.remove('has-error');
  }

  if (!valid) {
    showToast('Please fix the highlighted field.');
  }

  return valid;
}

function scoreFoodForPet(food, pet) {
  let score = food.baseScore;

  // Species match
  if (!food.species.includes(pet.species)) {
    score -= 20;
  }

  // Age
  if (food.age.includes(pet.ageCategory)) {
    score += 6;
  } else {
    score -= 8;
  }

  // Health focus
  if (pet.health !== 'none') {
    if (food.healthTags.includes(pet.health)) {
      if (pet.health === 'sensitive') {
        score += 10;
      } else if (pet.health === 'weight') {
        score += 10;
      } else if (pet.health === 'allergy') {
        score += 10;
      }
    } else {
      score -= 6;
    }
  } else {
    score += 2;
  }

  // Budget
  if (pet.budget !== 'any') {
    if (pet.budget === food.priceLevel) {
      score += 6;
    } else if (pet.budget === 'value' && food.priceLevel === 'premium') {
      score -= 8;
    } else if (pet.budget === 'premium' && food.priceLevel === 'value') {
      score -= 4;
    }
  }

  // Activity vs protein level
  if (pet.activity === 'high' && (food.proteinLevel === 'high' || food.proteinLevel === 'very-high')) {
    score += 4;
  }
  if (pet.activity === 'low' && food.proteinLevel === 'very-high') {
    score -= 3;
  }

  return Math.max(40, Math.min(score, 99));
}

function getRecommendationsForPet(pet) {
  const filtered = FOOD_DATABASE.filter(food => food.species.includes(pet.species));
  const scored = filtered.map(food => ({
    ...food,
    finalScore: scoreFoodForPet(food, pet)
  }));
  scored.sort((a, b) => b.finalScore - a.finalScore);
  return scored;
}

// --- Saved pets ------------------------------------------

function getSavedPets() {
  try {
    const raw = localStorage.getItem('pn-saved-pets');
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function savePetProfile(profile) {
  const saved = getSavedPets();
  const id = Date.now().toString();
  const entry = {
    id,
    petName: profile.petName || 'Unnamed',
    species: profile.species,
    ageCategory: profile.ageCategory,
    weight: profile.weight,
    activity: profile.activity,
    health: profile.health,
    budget: profile.budget
  };
  saved.unshift(entry);
  const trimmed = saved.slice(0, 6);
  localStorage.setItem('pn-saved-pets', JSON.stringify(trimmed));
  renderSavedPets();
}

function deleteSavedPet(id) {
  const filtered = getSavedPets().filter(p => p.id !== id);
  localStorage.setItem('pn-saved-pets', JSON.stringify(filtered));
  renderSavedPets();
  showToast('Saved pet removed.');
}

function renderSavedPets() {
  const saved = getSavedPets();
  savedPetsList.innerHTML = '';
  if (!saved.length) return;

  saved.forEach(pet => {
    const chip = document.createElement('div');
    chip.className = 'saved-pet-chip';
    const speciesEmoji = pet.species === 'dog' ? '🐶' : '🐱';
    chip.dataset.id = pet.id;

    chip.innerHTML = `
      <span class="saved-pet-main">
        ${speciesEmoji} ${pet.petName}
      </span>
      <small>${pet.weight.toFixed(1)} kg • ${pet.ageCategory}</small>
      <button type="button" class="saved-pet-delete" aria-label="Delete saved pet">&times;</button>
    `;

    savedPetsList.appendChild(chip);
  });
}

// --- Favourite foods (Like / Love) -----------------------

function getFavoriteFoodIds() {
  try {
    const raw = localStorage.getItem('pn-favorite-foods');
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function setFavoriteFoodIds(ids) {
  localStorage.setItem('pn-favorite-foods', JSON.stringify(ids));
}

function isFoodFavorite(id) {
  const favs = getFavoriteFoodIds();
  return favs.includes(id);
}

function toggleFavoriteFood(id) {
  let favs = getFavoriteFoodIds();
  if (favs.includes(id)) {
    favs = favs.filter(x => x !== id);
    showToast('Removed from favourites.');
  } else {
    favs.push(id);
    showToast('Added to favourites. We’ll “alert” you when it’s on sale (concept).');
  }
  setFavoriteFoodIds(favs);
  renderFavoritesStrip();
}

function renderFavoritesStrip() {
  if (!favoritesListEl) return;
  const favIds = getFavoriteFoodIds();
  favoritesListEl.innerHTML = '';

  if (!favIds.length) {
    favoritesListEl.innerHTML = `
      <span style="font-size:11px; color: var(--text-muted);">
        No favourites yet. Tap the heart on a food to track it here.
      </span>
    `;
    return;
  }

  favIds.forEach(id => {
    const food = FOOD_DATABASE.find(f => f.id === id);
    if (!food) return;
    const chip = document.createElement('div');
    chip.className = 'favorite-food-chip';
    chip.innerHTML = `
      <span>${food.emoji || '🐾'} ${food.name}</span>
      <span class="favorite-food-chip__score">${food.baseScore}/100</span>
    `;
    favoritesListEl.appendChild(chip);
  });
}

// --- User context (login / account) ----------------------

function getStoredUserContext() {
  try {
    const raw = localStorage.getItem('pn-user-context');
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveUserContext(ctx) {
  localStorage.setItem('pn-user-context', JSON.stringify(ctx));
}

function updateAccountUIFromContext() {
  const displayName = currentUserContext && currentUserContext.userName
    ? currentUserContext.userName
    : 'Guest';

  if (accountNameLabel) accountNameLabel.textContent = displayName;
  if (accountMenuName) accountMenuName.textContent = displayName;
}

function applyUserContextToUI(ctx) {
  currentUserContext = ctx;
  updateAccountUIFromContext();

  if (!userGreeting) return;

  const name = ctx.userName || 'there';
  let relationText = 'your pet';

  if (ctx.userRole === 'family-pet') relationText = 'your family’s pet';
  if (ctx.userRole === 'client-pet') relationText = 'a client’s pet';
  if (ctx.userRole === 'shelter-pet') relationText = 'a foster / shelter pet';
  if (ctx.userRole === 'other') relationText = 'this pet';

  userGreeting.textContent = `Hi ${name}, we’ll help you look after ${relationText}.`;
  userGreeting.hidden = false;
}

function clearUserContext() {
  localStorage.removeItem('pn-user-context');
  currentUserContext = null;
  if (userGreeting) {
    userGreeting.hidden = true;
    userGreeting.textContent = '';
  }
  updateAccountUIFromContext();
}

function initUserContext() {
  const stored = getStoredUserContext();
  if (stored && stored.userRole) {
    applyUserContextToUI(stored);
    if (onboardingOverlay) onboardingOverlay.style.display = 'none';
  } else {
    currentUserContext = null;
    updateAccountUIFromContext();
    if (onboardingOverlay) onboardingOverlay.style.display = 'flex';
  }
}

// --- UI helpers ------------------------------------------

function renderPetSummary(pet) {
  const speciesLabel = pet.species === 'dog' ? 'Dog' : 'Cat';
  const namePart = pet.petName ? `${pet.petName} • ` : '';
  petSummaryText.textContent = `${namePart}${speciesLabel}, ${pet.ageCategory}, ${pet.weight.toFixed(1)} kg`;
  petSummaryPill.hidden = false;
}

function prettyHealth(tags) {
  if (!tags || !tags.length) return 'General nutrition';
  if (tags.includes('sensitive')) return 'Sensitive digestion / skin';
  if (tags.includes('weight')) return 'Weight management';
  if (tags.includes('allergy')) return 'Grain / allergy friendly';
  return 'General nutrition';
}

function prettyPrice(level) {
  if (level === 'value') return 'Value range';
  if (level === 'mid') return 'Mid-range';
  if (level === 'premium') return 'Premium';
  return 'Any budget';
}

function prettyProtein(level) {
  if (level === 'very-high') return 'Very high';
  if (level === 'high') return 'High';
  if (level === 'moderate') return 'Moderate';
  return 'Balanced';
}

// Sorting

function sortRecommendations(list) {
  const criterion = sortBySelect ? sortBySelect.value : 'match';

  if (criterion === 'match') {
    return list.sort((a, b) => b.finalScore - a.finalScore);
  }
  if (criterion === 'price') {
    const order = { value: 1, mid: 2, premium: 3 };
    return list.sort((a, b) => (order[a.priceLevel] || 99) - (order[b.priceLevel] || 99));
  }
  if (criterion === 'protein') {
    const order = { 'moderate': 1, 'high': 2, 'very-high': 3 };
    return list.sort((a, b) => (order[b.proteinLevel] || 0) - (order[a.proteinLevel] || 0));
  }

  return list;
}

// --- Recommendations rendering ---------------------------

function renderRecommendations(recList, pet) {
  recommendationsList.innerHTML = '';

  if (!recList.length) {
    recommendationsList.innerHTML = `
      <p style="font-size:13px; color:#777; margin:0;">
        No recommendations available for this combination yet in the demo dataset.
      </p>
    `;
    comparePanel.hidden = true;
    return;
  }

  recList.forEach(food => {
    const card = document.createElement('div');
    card.className = 'rec-card';
    card.dataset.id = food.id;

    const checked = compareSelection.includes(food.id) ? 'checked' : '';
    const isFav = isFoodFavorite(food.id);

    card.innerHTML = `
      <div class="rec-avatar">${food.emoji || '🐾'}</div>
      <div class="rec-content">
        <p class="rec-title">${food.name}</p>
        <div class="rec-brand-line">
          <span class="rec-brand">${food.brand}</span>
          <span class="score-bubble">${food.finalScore}/100 match</span>
        </div>
        <div class="chip-row">
          <span class="chip chip-green">${prettyHealth(food.healthTags)}</span>
          <span class="chip">${prettyPrice(food.priceLevel)}</span>
          <span class="chip">Protein: ${prettyProtein(food.proteinLevel)}</span>
        </div>
        <div class="match-meter">
          <div class="match-meter-fill" style="width:${food.finalScore}%;"></div>
        </div>
      </div>
      <div class="rec-actions">
        <button class="favorite-toggle ${isFav ? 'favorite-toggle--active' : ''}" data-id="${food.id}" title="Add to favourites">
          ${isFav ? '❤️' : '🤍'}
        </button>
        <button class="btn btn-secondary view-detail-btn" data-id="${food.id}">
          View details
        </button>
        <div class="compare-control">
          <input type="checkbox" class="compare-checkbox" data-id="${food.id}" ${checked}>
          <span>Compare</span>
        </div>
      </div>
    `;

    recommendationsList.appendChild(card);
  });

  resultsSubtitle.textContent = `Top matches based on your pet’s profile. Tap a card to view details and feeding amount.`;
}

function highlightSelectedCard(foodId) {
  const cards = document.querySelectorAll('.rec-card');
  cards.forEach(card => {
    const match = card.dataset.id === foodId;
    card.classList.toggle('rec-card--active', match);
  });
}

function renderSkeletonRecommendations() {
  recommendationsList.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const sk = document.createElement('div');
    sk.className = 'skeleton-card';
    sk.innerHTML = `
      <div class="skeleton-avatar"></div>
      <div class="skeleton-content">
        <div class="skeleton-line medium"></div>
        <div class="skeleton-line short"></div>
        <div class="skeleton-line long"></div>
      </div>
    `;
    recommendationsList.appendChild(sk);
  }
}

// --- Details & Insights ----------------------------------

function renderFoodDetails(food, pet) {
  if (!food) return;

  currentFoodSelection = food;

  detailsPlaceholder.hidden = true;
  detailsContent.hidden = false;

  detailsContent.classList.remove('details-animate');
  void detailsContent.offsetWidth;
  detailsContent.classList.add('details-animate');

  detailName.textContent = food.name;
  detailBrand.textContent = `${food.brand} • ${prettyHealth(food.healthTags)}`;

  const recEntry = currentRecommendations.find(r => r.id === food.id);
  const matchScore = recEntry ? recEntry.finalScore : food.baseScore;
  detailScoreText.textContent = `${matchScore}/100 match`;

  detailTags.innerHTML = '';
  const tags = [
    prettyPrice(food.priceLevel),
    `Protein: ${prettyProtein(food.proteinLevel)}`
  ];
  food.healthTags.forEach(tag => {
    tags.push(prettyHealth([tag]));
  });

  const unique = [...new Set(tags)];
  unique.forEach(t => {
    const span = document.createElement('span');
    span.className = 'chip chip-green';
    span.textContent = t;
    detailTags.appendChild(span);
  });

  detailHighlights.textContent = food.highlights;
  detailIngredients.textContent = food.ingredients;

  renderInsights(food, pet, matchScore);

  if (pet && pet.weight) {
    feedWeightInput.value = pet.weight.toFixed(1);
    feedActivitySelect.value = pet.activity || 'normal';
  }

  updateFeedingAmount();
}

function renderInsights(food, pet, score) {
  insightsList.innerHTML = '';
  if (!pet) return;

  const insights = [];

  if (pet.health !== 'none') {
    if (food.healthTags.includes(pet.health)) {
      if (pet.health === 'sensitive') {
        insights.push('Formulated for sensitive digestion and/or skin, matching your pet’s health focus.');
      } else if (pet.health === 'weight') {
        insights.push('Supports weight management, which aligns with your pet’s weight-control goal.');
      } else if (pet.health === 'allergy') {
        insights.push('Grain-free / allergy-friendly profile that reduces common triggers.');
      }
    } else {
      insights.push('This option is not specifically targeted at your health focus, but still offers balanced nutrition.');
    }
  } else {
    insights.push('Suitable for pets without special health requirements.');
  }

  if (pet.budget !== 'any') {
    if (pet.budget === food.priceLevel) {
      insights.push(`Matches your chosen budget level (${prettyPrice(pet.budget)}).`);
    } else {
      insights.push(`This food sits outside your preferred budget (${prettyPrice(food.priceLevel)} vs ${prettyPrice(pet.budget)}).`);
    }
  }

  if (pet.activity === 'high' && (food.proteinLevel === 'high' || food.proteinLevel === 'very-high')) {
    insights.push('Higher protein content supports your pet’s active lifestyle.');
  } else if (pet.activity === 'low' && food.proteinLevel === 'very-high') {
    insights.push('Very-high protein may be more than needed for low-activity pets; monitor weight over time.');
  } else {
    insights.push('Protein level is appropriate for your pet’s general activity level.');
  }

  insights.push(`Overall match score: ${score}/100 compared to other options for this profile.`);

  insights.forEach(text => {
    const li = document.createElement('li');
    li.textContent = text;
    insightsList.appendChild(li);
  });
}

// --- Feeding calculator -----------------------------------

function estimateDailyAmount(weightKg, activityLevel, species) {
  if (!weightKg || weightKg <= 0) return null;

  let baseFactor;

  if (species === 'dog') {
    baseFactor = 30;
  } else {
    baseFactor = 25;
  }

  let activityMultiplier = 1.0;
  if (activityLevel === 'low') activityMultiplier = 0.85;
  if (activityLevel === 'high') activityMultiplier = 1.15;

  const grams = weightKg * baseFactor * activityMultiplier;
  return Math.round(grams);
}

function updateFeedingAmount() {
  if (!currentPetProfile || !currentFoodSelection) return;

  const weight = parseFloat(feedWeightInput.value);
  const act = feedActivitySelect.value;

  const grams = estimateDailyAmount(weight, act, currentPetProfile.species);
  if (!grams) {
    feedingOutput.textContent = 'Daily amount: – g (please enter a valid weight)';
    return;
  }

  feedingOutput.textContent = `Daily amount: ~${grams} g (split into 2–3 meals)`;
}

// --- Reminders & Care ------------------------------------

function buildFeedingSchedule() {
  const meals = parseInt(mealsPerDaySelect.value, 10) || 3;
  const patterns = {
    2: ['08:00', '18:00'],
    3: ['08:00', '13:00', '18:00'],
    4: ['07:00', '12:00', '17:00', '21:00']
  };
  const times = patterns[meals] || patterns[3];

  reminderOutput.innerHTML = '';

  const titleLi = document.createElement('li');
  let petName = (currentPetProfile && currentPetProfile.petName) || 'your pet';
  titleLi.textContent = `${meals} meals/day suggestion for ${petName}:`;
  reminderOutput.appendChild(titleLi);

  times.forEach(time => {
    const li = document.createElement('li');
    li.textContent = `• ${time}`;
    reminderOutput.appendChild(li);
  });
}

function saveHealthNotes() {
  const text = (healthNotesInput.value || '').trim();
  if (!text) {
    showToast('Add a short note first.');
    return;
  }
  healthNotesDisplay.textContent = text;
  showToast('Health note saved for this session.');
}

// --- Pet sitters -----------------------------------------

function getSittersForFilter(type) {
  if (type === 'any') return [...SITTERS_DATABASE];
  return SITTERS_DATABASE.filter(sitter => sitter.types.includes(type));
}

// sitter badges based on current pet
function getSitterMatchBadges(sitter, pet) {
  if (!pet) return [];

  const badges = [];
  const petsText = (sitter.pets || '').toLowerCase();
  const noteText = (sitter.note || '').toLowerCase();

  const isCat = pet.species === 'cat';
  const isDog = pet.species === 'dog';
  const isSenior = pet.ageCategory === 'senior';
  const needsExtraCare = pet.health === 'sensitive' || pet.health === 'allergy';

  if (isCat && petsText.includes('cat')) {
    badges.push('Best for cats');
  }
  if (isDog && petsText.includes('dog')) {
    badges.push('Great with dogs');
  }
  if (isSenior && (petsText.includes('senior') || noteText.includes('senior'))) {
    badges.push('Great with seniors');
  }
  if (needsExtraCare && (noteText.includes('meds') || noteText.includes('monitor'))) {
    badges.push('Extra care / meds friendly');
  }

  return [...new Set(badges)];
}

function renderSitters(type, areaText) {
  const list = getSittersForFilter(type);
  sittersList.innerHTML = '';

  if (!list.length) {
    sittersList.innerHTML = `
      <p style="font-size:13px; color:#777; margin:0;">
        No sitters match this filter in the demo data.
      </p>
    `;
    return;
  }

  list.forEach(sitter => {
    const card = document.createElement('div');
    card.className = 'sitter-card';

    const typeLabels = sitter.types.map(t =>
      t === 'boarding' ? 'Pet boarding at their place' : 'Home visit / drop-in'
    );

    const areaSnippet = areaText
      ? ` • near ${areaText}`
      : '';

    const matchBadges = getSitterMatchBadges(sitter, currentPetProfile);

    card.innerHTML = `
      <div class="sitter-avatar">${sitter.emoji}</div>
      <div class="sitter-main">
        <div class="sitter-header-row">
          <p class="sitter-name">${sitter.name}</p>
          <span class="sitter-rating">⭐ ${sitter.rating.toFixed(1)}</span>
        </div>
        <p class="sitter-meta">
          ${sitter.distance}${areaSnippet} • ${sitter.price}
        </p>
        <div class="sitter-tags">
          ${typeLabels.map(label => `<span class="sitter-tag">${label}</span>`).join('')}
          <span class="sitter-tag">${sitter.pets}</span>
          ${matchBadges.map(b => `<span class="sitter-tag sitter-tag--match">${b}</span>`).join('')}
        </div>
        <p class="sitter-note">${sitter.note}</p>
      </div>
    `;

    sittersList.appendChild(card);
  });
}

function renderSittersSkeleton() {
  if (!sittersList) return;
  sittersList.innerHTML = '';

  for (let i = 0; i < 3; i++) {
    const sk = document.createElement('div');
    sk.className = 'skeleton-card';
    sk.innerHTML = `
      <div class="skeleton-avatar"></div>
      <div class="skeleton-content">
        <div class="skeleton-line medium"></div>
        <div class="skeleton-line short"></div>
        <div class="skeleton-line long"></div>
      </div>
    `;
    sittersList.appendChild(sk);
  }
}

// --- Local Food Shop Lens --------------------------------

function getShopsForPetAndRadius(pet, radiusKm) {
  if (!pet) return SHOPS_DATABASE;
  return SHOPS_DATABASE.filter(shop =>
    shop.supportsSpecies.includes(pet.species)
  );
}

function buildShopSaleInfo(shop, favIds) {
  if (!favIds.length) return { onSale: false, text: '' };

  const rand = Math.random();
  const effectiveChance = shop.baseSaleChance;

  if (rand < effectiveChance) {
    return {
      onSale: true,
      text: 'One of your favourite foods is on sale here (concept alert).'
    };
  }
  return { onSale: false, text: '' };
}

function renderShopMap(shops, areaText) {
  if (!shopsMap) return;
  shopsMap.innerHTML = '';

  // User "house" pin
  const userMarker = document.createElement('div');
  userMarker.className = 'map-marker map-marker--user';
  userMarker.style.left = '20%';
  userMarker.style.top = '70%';

  userMarker.innerHTML = `
    <div class="map-pin">
      <div class="map-pin__icon">🏠</div>
    </div>
    <div class="map-label">${areaText ? areaText : 'You'}</div>
  `;
  shopsMap.appendChild(userMarker);

  // Shop pins
  shops.forEach((shop, index) => {
    const marker = document.createElement('div');
    marker.className = 'map-marker map-marker--shop';

    const left = 45 + (index * 15);
    const top = 25 + (index * 10);
    marker.style.left = `${Math.min(left, 85)}%`;
    marker.style.top = `${Math.min(top, 70)}%`;

    marker.innerHTML = `
      <div class="map-pin">
        <div class="map-pin__icon">${shop.emoji || '🛒'}</div>
      </div>
      <div class="map-label">${shop.name}</div>
    `;

    shopsMap.appendChild(marker);
  });
}

function renderShopsList(shops, areaText) {
  if (!shopsList) return;
  shopsList.innerHTML = '';

  const favIds = getFavoriteFoodIds();

  if (!shops.length) {
    shopsList.innerHTML = `
      <p style="font-size:13px; color:#777; margin:0;">
        No concept shops match this combination yet. Try adjusting your range or pet profile.
      </p>
    `;
    return;
  }

  shops.forEach(shop => {
    const card = document.createElement('div');
    card.className = 'shop-card';

    const saleInfo = buildShopSaleInfo(shop, favIds);

    const speciesLabel =
      shop.supportsSpecies.length === 2 ? 'Dogs & cats' :
      shop.supportsSpecies[0] === 'dog' ? 'Dogs only' : 'Cats only';

    const areaSnippet = areaText
      ? `• near ${areaText}`
      : `• ${shop.areaHint}`;

    card.innerHTML = `
      <div class="shop-emoji">${shop.emoji}</div>
      <div class="shop-main">
        <div class="shop-header-row">
          <p class="shop-name">${shop.name}</p>
          <span class="shop-meta">${shop.distance}</span>
        </div>
        <p class="shop-meta">
          ${speciesLabel} ${areaSnippet}
        </p>
        <div class="shop-badges">
          <span class="shop-badge">Concept partner</span>
          ${saleInfo.onSale ? `<span class="shop-badge shop-badge--sale">Favourite on sale</span>` : ''}
        </div>
        ${saleInfo.onSale ? `<p class="sitter-note">${saleInfo.text}</p>` : ''}
      </div>
    `;

    shopsList.appendChild(card);
  });
}

// --- Compare panel ---------------------------------------

function updateCompareSelection(foodId, checked) {
  if (checked) {
    if (!compareSelection.includes(foodId)) {
      if (compareSelection.length >= 2) {
        showToast('You can compare up to 2 foods at a time.');
        const checkbox = document.querySelector(`.compare-checkbox[data-id="${foodId}"]`);
        if (checkbox) checkbox.checked = false;
        return;
      }
      compareSelection.push(foodId);
    }
  } else {
    compareSelection = compareSelection.filter(id => id !== foodId);
  }
  renderComparePanel();
}

function renderComparePanel() {
  if (!compareSelection.length) {
    comparePanel.hidden = true;
    compareGrid.innerHTML = '';
    return;
  }

  const [idA, idB] = compareSelection;
  const foodA = currentRecommendations.find(f => f.id === idA);
  const foodB = currentRecommendations.find(f => f.id === idB);

  compareGrid.innerHTML = `
    <div class="compare-label">Metric</div>
    <div class="compare-label compare-cell-title">${foodA ? foodA.name : '–'}</div>
    <div class="compare-label compare-cell-title">${foodB ? foodB.name : '–'}</div>

    <div>Match score</div>
    <div>${foodA ? foodA.finalScore : '–'}</div>
    <div>${foodB ? foodB.finalScore : '–'}</div>

    <div>Price level</div>
    <div><span class="compare-pill">${foodA ? prettyPrice(foodA.priceLevel) : '–'}</span></div>
    <div><span class="compare-pill">${foodB ? prettyPrice(foodB.priceLevel) : '–'}</span></div>

    <div>Protein</div>
    <div>${foodA ? prettyProtein(foodA.proteinLevel) : '–'}</div>
    <div>${foodB ? prettyProtein(foodB.proteinLevel) : '–'}</div>

    <div>Health focus</div>
    <div>${foodA ? prettyHealth(foodA.healthTags) : '–'}</div>
    <div>${foodB ? prettyHealth(foodB.healthTags) : '–'}</div>
  `;

  comparePanel.hidden = false;
}

// --- Toast helper ----------------------------------------

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}

// --- THEME TOGGLE ----------------------------------------

function applyStoredThemePreference() {
  const stored = localStorage.getItem('pn-theme');
  if (stored === 'dark') {
    document.body.classList.add('theme-dark');
  } else if (stored === 'light') {
    document.body.classList.remove('theme-dark');
  } else {
    const prefersDark = window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      document.body.classList.add('theme-dark');
    }
  }
  updateThemeToggleVisual();
}

function updateThemeToggleVisual() {
  if (!themeToggle) return;
  const iconEl = themeToggle.querySelector('.theme-toggle__icon');
  const labelEl = themeToggle.querySelector('.theme-toggle__label');
  const isDark = document.body.classList.contains('theme-dark');

  if (iconEl) iconEl.textContent = isDark ? '🌙' : '☀️';
  if (labelEl) labelEl.textContent = isDark ? 'Dark' : 'Light';
}

// --- Init theme, user context, saved pets, favourites ----

applyStoredThemePreference();
initUserContext();
renderSavedPets();
renderFavoritesStrip();

// Theme toggle
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('theme-dark');
    const isDark = document.body.classList.contains('theme-dark');
    localStorage.setItem('pn-theme', isDark ? 'dark' : 'light');
    updateThemeToggleVisual();
  });
}

// Clear weight error on input
if (weightInput) {
  weightInput.addEventListener('input', () => {
    if (weightError) weightError.hidden = true;
    weightInput.classList.remove('has-error');
  });
}

// Onboarding submit (login)
if (onboardingForm) {
  onboardingForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('userName').value.trim();
    const userRole = document.getElementById('userRole').value;

    const ctx = { userName: name, userRole };
    saveUserContext(ctx);
    applyUserContextToUI(ctx);

    if (onboardingOverlay) onboardingOverlay.style.display = 'none';
    showToast(`Welcome${name ? ' ' + name : ''}!`);
  });
}

// Account button: toggle small menu
if (accountBtn && accountMenu) {
  accountBtn.addEventListener('click', () => {
    accountMenu.classList.toggle('show');
  });

  // Click outside to close
  document.addEventListener('click', e => {
    if (!accountMenu.classList.contains('show')) return;
    if (accountBtn.contains(e.target) || accountMenu.contains(e.target)) return;
    accountMenu.classList.remove('show');
  });
}

// Switch user / log out
if (switchUserBtn) {
  switchUserBtn.addEventListener('click', () => {
    clearUserContext();
    if (accountMenu) accountMenu.classList.remove('show');
    if (onboardingOverlay) onboardingOverlay.style.display = 'flex';
    showToast('Logged out. Add a new user profile.');
  });
}

// --- Event listeners --------------------------------------

// Submit with fake "AI" loading state
petForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const profile = collectPetProfile();
  if (!validatePetProfile(profile)) return;

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.classList.add('is-loading');
    submitBtn.textContent = 'Analyzing...';
  }
  resultsSubtitle.textContent = 'Analyzing your pet’s profile and matching foods...';
  recommendationsList.innerHTML = '';
  renderSkeletonRecommendations();

  setTimeout(() => {
    currentPetProfile = profile;
    renderPetSummary(profile);
    savePetProfile(profile);

    const recs = getRecommendationsForPet(profile);
    currentRecommendations = recs;

    compareSelection = [];
    renderComparePanel();

    const sorted = sortRecommendations([...recs]);
    renderRecommendations(sorted, profile);

    if (sorted.length > 0) {
      highlightSelectedCard(sorted[0].id);
      renderFoodDetails(sorted[0], profile);
    } else {
      detailsPlaceholder.hidden = false;
      detailsContent.hidden = true;
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-loading');
      submitBtn.textContent = 'Get recommendations';
    }

    if (currentPetProfile) {
      const name = currentPetProfile.petName || (currentPetProfile.species === 'dog' ? 'your dog' : 'your cat');
      showToast(`Updated recommendations for ${name}.`);
    }
  }, 600);
});

// Delegate click for details, favourite heart, compare
recommendationsList.addEventListener('click', function (e) {
  const btn = e.target.closest('.view-detail-btn');
  if (btn) {
    const id = btn.dataset.id;
    const food = currentRecommendations.find(f => f.id === id) ||
                 FOOD_DATABASE.find(f => f.id === id);
    if (food) {
      renderFoodDetails(food, currentPetProfile);
      highlightSelectedCard(id);
    }
    return;
  }

  const favBtn = e.target.closest('.favorite-toggle');
  if (favBtn) {
    const id = favBtn.dataset.id;
    toggleFavoriteFood(id);

    if (currentRecommendations.length && currentPetProfile) {
      const sorted = sortRecommendations([...currentRecommendations]);
      renderRecommendations(sorted, currentPetProfile);
      if (currentFoodSelection) {
        highlightSelectedCard(currentFoodSelection.id);
      }
    }
    renderFavoritesStrip();
    return;
  }

  const checkbox = e.target.closest('.compare-checkbox');
  if (checkbox) {
    const id = checkbox.dataset.id;
    updateCompareSelection(id, checkbox.checked);
  }
});

// Sort dropdown
if (sortBySelect) {
  sortBySelect.addEventListener('change', () => {
    if (!currentPetProfile || !currentRecommendations.length) return;
    const sorted = sortRecommendations([...currentRecommendations]);
    renderRecommendations(sorted, currentPetProfile);
    if (sorted.length) {
      highlightSelectedCard(sorted[0].id);
      renderFoodDetails(sorted[0], currentPetProfile);
    }
  });
}

// Saved pet chips click (load or delete)
savedPetsList.addEventListener('click', e => {
  const deleteBtn = e.target.closest('.saved-pet-delete');
  if (deleteBtn) {
    const chip = deleteBtn.closest('.saved-pet-chip');
    if (!chip) return;
    const id = chip.dataset.id;
    deleteSavedPet(id);
    return;
  }

  const chip = e.target.closest('.saved-pet-chip');
  if (!chip) return;
  const id = chip.dataset.id;
  const saved = getSavedPets();
  const pet = saved.find(p => p.id === id);
  if (!pet) return;

  document.getElementById('petName').value = pet.petName;
  document.getElementById('species').value = pet.species;
  document.getElementById('ageCategory').value = pet.ageCategory;
  document.getElementById('weight').value = pet.weight;
  document.getElementById('activity').value = pet.activity;
  document.getElementById('health').value = pet.health;
  document.getElementById('budget').value = pet.budget;

  currentPetProfile = pet;
  renderPetSummary(pet);

  const recs = getRecommendationsForPet(pet);
  currentRecommendations = recs;
  compareSelection = [];
  renderComparePanel();

  const sorted = sortRecommendations([...recs]);
  renderRecommendations(sorted, pet);
  if (sorted.length > 0) {
    highlightSelectedCard(sorted[0].id);
    renderFoodDetails(sorted[0], pet);
  } else {
    detailsPlaceholder.hidden = false;
    detailsContent.hidden = true;
  }
});

// Feeding calculator events
calculateBtn.addEventListener('click', updateFeedingAmount);
feedWeightInput.addEventListener('change', updateFeedingAmount);
feedActivitySelect.addEventListener('change', updateFeedingAmount);

// Clear compare button
clearCompareBtn.addEventListener('click', () => {
  compareSelection = [];
  renderComparePanel();
  document.querySelectorAll('.compare-checkbox').forEach(cb => {
    cb.checked = false;
  });
});

// Reminders panel events
if (buildScheduleBtn) {
  buildFeedingSchedule();
  buildScheduleBtn.addEventListener('click', buildFeedingSchedule);
}

if (saveHealthNotesBtn) {
  saveHealthNotesBtn.addEventListener('click', saveHealthNotes);
}

// Sitters events with fake matching
if (sittersList) {
  renderSittersSkeleton();
  setTimeout(() => {
    renderSitters('any', '');
  }, 700);
}

if (sittersSearchBtn) {
  if (!sittersSearchBtn.dataset.originalText) {
    sittersSearchBtn.dataset.originalText = sittersSearchBtn.textContent;
  }

  sittersSearchBtn.addEventListener('click', () => {
    const type = sittersTypeSelect.value;
    const area = (sittersLocationInput.value || '').trim();

    sittersSearchBtn.disabled = true;
    sittersSearchBtn.classList.add('is-loading');
    sittersSearchBtn.textContent = 'Matching sitters…';
    renderSittersSkeleton();

    setTimeout(() => {
      renderSitters(type, area);

      sittersSearchBtn.disabled = false;
      sittersSearchBtn.classList.remove('is-loading');
      sittersSearchBtn.textContent = sittersSearchBtn.dataset.originalText || 'Find nearby sitters (concept)';

      showToast('We’ve matched some sitter options for you (concept).');
    }, 800);
  });
}

// Initial Local Food Shop Lens state
if (shopsMap && shopsList) {
  const initialShops = getShopsForPetAndRadius(currentPetProfile || { species: 'dog' }, 5);
  renderShopMap(initialShops, '');
  renderShopsList(initialShops, '');
}

// Search button for shops with fake loading
if (shopsSearchBtn) {
  if (!shopsSearchBtn.dataset.originalText) {
    shopsSearchBtn.dataset.originalText = shopsSearchBtn.textContent;
  }

  shopsSearchBtn.addEventListener('click', () => {
    const area = (shopLocationInput.value || '').trim();
    const radius = parseInt(shopRadiusSelect.value, 10) || 5;

    shopsSearchBtn.disabled = true;
    shopsSearchBtn.classList.add('is-loading');
    shopsSearchBtn.textContent = 'Scanning shops…';

    if (shopsList) {
      shopsList.innerHTML = '';
      for (let i = 0; i < 3; i++) {
        const sk = document.createElement('div');
        sk.className = 'skeleton-card';
        sk.innerHTML = `
          <div class="skeleton-avatar"></div>
          <div class="skeleton-content">
            <div class="skeleton-line medium"></div>
            <div class="skeleton-line short"></div>
            <div class="skeleton-line long"></div>
          </div>
        `;
        shopsList.appendChild(sk);
      }
    }

    setTimeout(() => {
      const shops = getShopsForPetAndRadius(currentPetProfile || { species: 'dog' }, radius);
      renderShopMap(shops, area);
      renderShopsList(shops, area);

      shopsSearchBtn.disabled = false;
      shopsSearchBtn.classList.remove('is-loading');
      shopsSearchBtn.textContent = shopsSearchBtn.dataset.originalText;

      showToast('Local shop ideas updated (concept only).');
    }, 800);
  });
}
