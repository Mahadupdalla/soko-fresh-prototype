# Soko Fresh: architecture decision and prototype

**Soko Fresh** is an app idea for a grocery stall (mama mboga) in Eastleigh,
Nairobi: customers order vegetables on their phone and a boda boda rider
delivers them. The business, the products and the prices are invented.

This repository has two parts:

1. **[ARCHITECTURE.md](ARCHITECTURE.md)**: native, React Native / Flutter,
   Capacitor and PWA compared for this idea, the choice (**Capacitor**) with
   three reasons, and a layer diagram drawn with Mermaid.
2. **A React (Vite) prototype** of the most important screens, built for
   phone size.

Built for the "Mobile application architecture" topic (Delhi College,
AI-Powered Full-Stack, Month 2).

## The decision in short

Soko Fresh should be built with **Capacitor**, because:

1. one React codebase serves Android, iOS and the web;
2. it gives the phone features the app needs (GPS, push notifications), which
   a PWA does not give reliably;
3. the screens are lists and forms, which do not need native speed, and the
   result is a real app for Google Play.

The full comparison is in [ARCHITECTURE.md](ARCHITECTURE.md).

## The prototype

| 1. Shop | 2. Basket | 3. Checkout |
|---|---|---|
| <img src="screenshots/1-shop.png" width="240" alt="Shop screen: a list of vegetables with prices and Add buttons"> | <img src="screenshots/2-basket.png" width="240" alt="Basket screen: chosen items, delivery fee and total"> | <img src="screenshots/3-checkout.png" width="240" alt="Checkout screen: name, phone, landmark and a Share my location button"> |

| 4. Order status | Offline message |
|---|---|
| <img src="screenshots/4-order.png" width="240" alt="Order screen: order number and four steps, the first one done"> | <img src="screenshots/5-offline.png" width="240" alt="A yellow message at the top says You are offline"> |

All screenshots are 390px wide (phone size).

What works:

- **Shop**: add items, change quantities with − and +.
- **Basket**: quantities, items total, KES 100 delivery fee, total. The
  basket is saved on the phone, so it is still there after closing the app.
- **Checkout**: name, Kenyan phone number and landmark are checked.
  "Share my location" is optional and asks for permission.
- **Order status**: order number and the four delivery steps.
- **Offline message** (optional part): appears when the network is lost. The
  basket still works, and "Place order" is switched off until the network is
  back.
- **Web app manifest** (optional part): name, colours and icons, so a browser
  can install the page like an app.

What is **not** real: there is no server. The product list is fixed in the
code, the order is not sent anywhere, the order always stays on step 1, and
no notification is sent.

## Phone features and permissions

What the finished Capacitor app would need. The prototype uses the browser's
own versions of the first and third rows.

| Feature | Why Soko Fresh needs it | Capacitor plugin | Android | iOS | Does the user see a prompt? |
|---|---|---|---|---|---|
| Location (GPS) | A pin for the rider, because many homes have no house number | `@capacitor/geolocation` | `ACCESS_COARSE_LOCATION` and `ACCESS_FINE_LOCATION` in `AndroidManifest.xml` | `NSLocationWhenInUseUsageDescription` and `NSLocationAlwaysAndWhenInUseUsageDescription` in `Info.plist`, each with a sentence explaining why | Yes |
| Push notifications | "Your rider is on the way", also when the app is closed | `@capacitor/push-notifications` (uses Firebase Cloud Messaging on Android) | `POST_NOTIFICATIONS`, asked at run time on Android 13 and newer | The Push Notifications capability switched on in Xcode | Yes |
| Network status | Show the offline message, hold the order until online | `@capacitor/network` | No prompt | No prompt | No |
| Internet | Load products, send orders | none | `INTERNET` in the manifest (granted at install) | nothing to add | No |
| Storage on the phone | Keep the basket if the app is closed | `@capacitor/preferences` | none | none | No |

Rules the app follows for permissions:

- **Ask only when it is needed.** Location is asked when the customer taps
  "Share my location", not when the app opens.
- **Explain first.** The line under the button says what the location is used
  for.
- **Keep working after "no".** If the customer refuses, the landmark is enough
  to place the order. This was tested (see below).
- **Ask for nothing extra.** Soko Fresh does not need the camera, contacts or
  microphone, so it does not ask for them.

Where the permission names come from: the Capacitor documentation for
[Geolocation](https://capacitorjs.com/docs/v8/apis/geolocation) and
[Push Notifications](https://capacitorjs.com/docs/v8/apis/push-notifications),
and the Android page on the
[notification permission](https://developer.android.com/develop/ui/views/notifications/notification-permission).
The Network, Internet and Preferences rows were **not** checked against the
documentation and should be confirmed when the plugins are installed.

## How to run it

You need Node.js 20 or newer.

```bash
git clone https://github.com/Mahadupdalla/soko-fresh-prototype.git
cd soko-fresh-prototype
npm install
npm run dev
```

Then open the address the terminal prints (normally http://localhost:5173).
To see it at phone size, open Chrome DevTools and switch on device mode
(Ctrl+Shift+M, or Cmd+Shift+M on a Mac). To see the offline message, choose
"Offline" in the DevTools Network tab.

Other commands: `npm run build` (type-check and build) and `npm run lint`.

## Where things are

```
ARCHITECTURE.md                    the comparison, the choice and the diagram
docs/architecture-layers.png       the diagram as a picture
index.html                         viewport tag and link to the manifest
public/manifest.webmanifest        web app manifest (PWA)
public/icon-192.png, icon-512.png  app icons
src/App.tsx                        holds the state and shows one screen at a time
src/basket.ts                      basket maths, saving, KES formatting
src/products.ts                    the sample products
src/hooks/useOnline.ts             is the phone online?
src/components/ShopScreen.tsx      screen 1
src/components/BasketScreen.tsx    screen 2
src/components/CheckoutScreen.tsx  screen 3, with the location button
src/components/OrderScreen.tsx     screen 4
src/components/BottomNav.tsx       the tab bar at the bottom
src/components/QuantityControl.tsx the Add / − 2 + buttons
src/index.css                      all the styles
```

## AI tools and prompts

**Tool:** Claude (Anthropic), working as a coding agent.

**How it was used, honestly:** Claude chose the app idea, wrote
ARCHITECTURE.md (including the arguments for and against each approach and
the choice of Capacitor), drew the Mermaid diagram, wrote the prototype and
this README, and made the commits (each is marked `Co-Authored-By: Claude`).

**The prompts I gave:**

1. Two screenshots of the build brief, with the message "build".
2. An instruction from earlier in the same conversation still applied: build
   the whole project in one go, with one commit per step, and include the
   optional parts.

That is all I wrote. The brief says to ask the AI to argue for and against
each approach and then make my own decision. The for-and-against is in
ARCHITECTURE.md, but **the decision there was made by Claude, not by me**. I
am reading it so that I can defend it or change it.

**Checking the Mermaid diagram:** Claude rendered it with the Mermaid
command-line tool (`@mermaid-js/mermaid-cli`), looked at the picture, and
compared the layers with the lesson: React app, WebView, Capacitor bridge,
native plugins, Android / iOS. The picture is in
`docs/architecture-layers.png`.

## What was checked, and how

Claude ran the production build in headless Chrome with a script:

- the whole flow at 390px: add items, basket totals (for example 2 × 120 + 20
  \+ 100 delivery = KES 360), checkout, order page
- the basket is still there after reloading the page
- the three form checks (empty name, bad phone number, empty landmark)
- location **allowed** (with a test position): coordinates appear and are
  shown on the order
- location **refused**: a message appears and the order can still be placed
- **offline**: the message appears, items can still be added, "Place order"
  is switched off, and everything returns to normal when back online
- no sideways scrolling at 320px and 390px on all four screens, and every
  button and field is at least 44px tall
- at 1280px the app stays a centred 480px column
- the manifest loads and Chrome reports no errors in it
- no errors in the console; `npm run build` and `npm run lint` pass

One problem turned up while checking: after a form error, the red message
stayed on the screen even when the field had been corrected. It now clears as
soon as the customer types (commit "Fix checkout error message staying on
screen…").

**Not checked:**

- Nothing was opened on a real phone.
- **Capacitor is not installed.** This is a web prototype; no Android or iOS
  app was built.
- **Installing it as a PWA was not tried.** The test browser cannot install
  apps, so only the manifest itself was checked.
- There is **no service worker**, so an installed copy would not open without
  a network. The offline message works while the page is already open.
- It is not deployed anywhere.
