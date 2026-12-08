// Demo-only sign-in for a static site: no server, nothing is sent anywhere.
// The signed-in user is kept in localStorage for this browser only.
var UrbanAuth = (function () {
  var KEY = 'urbancart_user';
  var USERS = { 'demo@urbancart.shop': { password: 'Demo@1234', name: 'Alex Morgan' } };
  return {
    signIn: function (email, password) {
      var u = USERS[email];
      if (!u || u.password !== password) return false;
      localStorage.setItem(KEY, JSON.stringify({ email: email, name: u.name }));
      return true;
    },
    signOut: function () { localStorage.removeItem(KEY); location.href = 'login.html'; },
    user: function () { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } },
    // Pages behind the login call this first: signed-out visitors go to the sign-in page.
    require: function () {
      if (!this.user()) location.replace('login.html?next=' + location.pathname.split('/').pop());
    }
  };
})();
