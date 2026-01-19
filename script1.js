const { BehaviorSubject, fromEvent, Subject } = rxjs;

const loggedInSpan = document.querySelector("span#logged-in");
const loginButton = document.querySelector("button#login");
const logoutButton = document.querySelector("button#logout");
const printStateButton = document.querySelector("button#print-state");

const isLoggedIn$ = new BehaviorSubject(false);

fromEvent(loginButton, "click").subscribe(() => isLoggedIn$.next(true));
fromEvent(logoutButton, "click").subscribe(() => isLoggedIn$.next(false));

// Navigation bar
isLoggedIn$.subscribe(
  (isLoggedIn) => (loggedInSpan.innerText = isLoggedIn.toString())
);

// Buttons
isLoggedIn$.subscribe((isLoggedIn) => {
  logoutButton.style.display = isLoggedIn ? "block" : "none";
  loginButton.style.display = !isLoggedIn ? "block" : "none";
});

fromEvent(printStateButton, "click").subscribe(() =>
  console.log("User is logged in:", isLoggedIn$.value)
);

// ne rast se duam ta shfaqim ne console pa shtypur butonin Print State
isLoggedIn$.subscribe((isLoggedIn) => {
  console.log("User is logged in:", isLoggedIn$.getValue());
});
