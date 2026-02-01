// Auth utility functions for localStorage management

const USERS_KEY = 'meraz_users';
const CURRENT_USER_KEY = 'meraz_current_user';
const REGISTRATIONS_KEY = 'meraz_registrations';
const CART_KEY = 'meraz_cart';
const PURCHASES_KEY = 'meraz_purchases';

// User Management
export const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const saveUser = (user) => {
  const users = getUsers();
  const existingUser = users.find(u => u.email === user.email);
  if (existingUser) {
    return { success: false, message: 'Email already registered' };
  }
  users.push({
    ...user,
    id: Date.now(),
    createdAt: new Date().toISOString()
  });
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { success: true, message: 'Account created successfully' };
};

export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    const { password: _, ...safeUser } = user;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    return { success: true, user: safeUser };
  }
  return { success: false, message: 'Invalid email or password' };
};

export const getCurrentUser = () => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const isLoggedIn = () => {
  return getCurrentUser() !== null;
};

// Event Registration Management
export const getRegistrations = () => {
  const registrations = localStorage.getItem(REGISTRATIONS_KEY);
  return registrations ? JSON.parse(registrations) : [];
};

export const registerForEvent = (eventId, eventName) => {
  const user = getCurrentUser();
  if (!user) {
    return { success: false, message: 'Please login to register for events', requiresLogin: true };
  }

  const registrations = getRegistrations();
  const existingReg = registrations.find(
    r => r.eventId === eventId && r.userId === user.id
  );

  if (existingReg) {
    return { success: false, message: 'Already registered for this event' };
  }

  registrations.push({
    id: Date.now(),
    eventId,
    eventName,
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    registeredAt: new Date().toISOString()
  });

  localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations));
  return { success: true, message: `Successfully registered for ${eventName}!` };
};

export const getUserRegistrations = () => {
  const user = getCurrentUser();
  if (!user) return [];
  
  const registrations = getRegistrations();
  return registrations.filter(r => r.userId === user.id);
};

export const isRegisteredForEvent = (eventId) => {
  const user = getCurrentUser();
  if (!user) return false;
  
  const registrations = getRegistrations();
  return registrations.some(r => r.eventId === eventId && r.userId === user.id);
};

export const unregisterFromEvent = (eventId) => {
  const user = getCurrentUser();
  if (!user) return { success: false, message: 'Not logged in' };

  let registrations = getRegistrations();
  const initialLength = registrations.length;
  registrations = registrations.filter(
    r => !(r.eventId === eventId && r.userId === user.id)
  );

  if (registrations.length === initialLength) {
    return { success: false, message: 'Registration not found' };
  }

  localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations));
  return { success: true, message: 'Successfully unregistered from event' };
};

// Cart Management
export const getCart = () => {
  const cart = localStorage.getItem(CART_KEY);
  return cart ? JSON.parse(cart) : { pass: null, addons: [] };
};

export const setCartPass = (pass) => {
  const cart = getCart();
  cart.pass = pass;
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  return cart;
};

export const addAddonToCart = (addon) => {
  const cart = getCart();
  const existingAddon = cart.addons.find(a => a.id === addon.id);
  if (!existingAddon) {
    cart.addons.push(addon);
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }
  return cart;
};

export const removeAddonFromCart = (addonId) => {
  const cart = getCart();
  cart.addons = cart.addons.filter(a => a.id !== addonId);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  return cart;
};

export const clearCart = () => {
  localStorage.setItem(CART_KEY, JSON.stringify({ pass: null, addons: [] }));
};

export const getCartTotal = () => {
  const cart = getCart();
  let total = 0;
  if (cart.pass) {
    total += cart.pass.price;
  }
  cart.addons.forEach(addon => {
    total += addon.price;
  });
  return total;
};

// Purchases Management
export const getPurchases = () => {
  const purchases = localStorage.getItem(PURCHASES_KEY);
  return purchases ? JSON.parse(purchases) : [];
};

export const getUserPurchases = () => {
  const user = getCurrentUser();
  if (!user) return [];
  
  const purchases = getPurchases();
  return purchases.filter(p => p.userId === user.id);
};

export const completePurchase = () => {
  const user = getCurrentUser();
  if (!user) {
    return { success: false, message: 'Please login to complete purchase', requiresLogin: true };
  }

  const cart = getCart();
  if (!cart.pass) {
    return { success: false, message: 'No pass selected' };
  }

  const purchases = getPurchases();
  
  // Check if user already has a pass
  const existingPass = purchases.find(p => p.userId === user.id && p.type === 'pass');
  if (existingPass) {
    return { success: false, message: 'You already have a pass. Upgrades coming soon!' };
  }

  const orderId = `MRZ-${Date.now().toString(36).toUpperCase()}`;
  
  // Add pass purchase
  purchases.push({
    id: Date.now(),
    orderId,
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    type: 'pass',
    item: cart.pass,
    purchasedAt: new Date().toISOString(),
    status: 'confirmed'
  });

  // Add addon purchases
  cart.addons.forEach(addon => {
    purchases.push({
      id: Date.now() + Math.random(),
      orderId,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      type: 'addon',
      item: addon,
      purchasedAt: new Date().toISOString(),
      status: 'confirmed'
    });
  });

  localStorage.setItem(PURCHASES_KEY, JSON.stringify(purchases));
  clearCart();
  
  return { 
    success: true, 
    message: 'Purchase completed successfully!',
    orderId,
    total: cart.pass.price + cart.addons.reduce((sum, a) => sum + a.price, 0)
  };
};

export const getUserPass = () => {
  const purchases = getUserPurchases();
  const passPurchase = purchases.find(p => p.type === 'pass');
  return passPurchase ? passPurchase.item : null;
};

export const getUserAddons = () => {
  const purchases = getUserPurchases();
  return purchases.filter(p => p.type === 'addon').map(p => p.item);
};
