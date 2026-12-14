# Architecture decision: Soko Fresh

## The app idea

**Soko Fresh** is an ordering app for a grocery stall (a mama mboga business)
in Eastleigh, Nairobi. The business is invented for this project.

Customers in the nearby estates:

1. browse today's vegetables and fruit with prices in KES,
2. put items in a basket,
3. give a delivery landmark, and optionally their GPS position, and place the
   order,
4. follow the order until a boda boda rider delivers it. Payment is by M-Pesa
   or cash on delivery.

What this means for the architecture:

| Need | Why it matters |
|---|---|
| Android first, iOS later | Most customers use low-cost Android phones |
| GPS position | Many addresses have no house number, so a pin helps the rider |
| Push notifications | "Your rider is on the way" must arrive when the app is closed |
| Works on a poor network | Mobile data is often slow or switched off to save bundles |
| Small team, small budget | One developer who knows React, no Kotlin or Swift |
| Simple screens | Lists, a form and a status page. No 3D, no heavy animation |

## The four options, for this idea

| | Native (Kotlin + Swift) | React Native / Flutter | Capacitor | PWA |
|---|---|---|---|---|
| What it is | One app per platform, built with the platform's own tools | One codebase that draws native UI | Our React web app inside a native shell (WebView + plugins) | A website that can be installed and can work offline |
| Codebases | Two | One | One, shared with the website | One |
| New language to learn | Kotlin and Swift | React Native: new components and tooling. Flutter: Dart | None. Same React, HTML and CSS | None |
| GPS | Full | Full | Yes, Geolocation plugin | Yes, in the browser |
| Push when the app is closed | Full | Full | Yes, Push Notifications plugin | Weakest of the four, and depends on the browser and on the user installing it |
| Speed for lists and forms | Best, more than this app needs | Very good | Good enough | Good enough |
| Google Play / App Store | Yes | Yes | Yes | No store listing by default |
| Cost and time for one React developer | Highest | Medium | Low | Lowest |

### For and against, one by one

**Native (Kotlin for Android, Swift for iOS)**

- For: best performance and full access to every phone feature.
- Against: two separate codebases to build and maintain, in two languages the
  developer does not know. Soko Fresh has no feature that needs this power.

**React Native or Flutter**

- For: one codebase, native UI, full device access, real store apps.
- Against: the existing React web code cannot be reused as it is. React Native
  replaces HTML and CSS with its own components, and Flutter needs Dart. The
  business would still need a separate website.

**Capacitor**

- For: the same React app runs on Android, iOS and the web. Plugins give GPS,
  push notifications and network status. The result is a real app that the
  stores accept.
- Against: the UI runs in a WebView, so it is slower than native for heavy
  graphics, and each device feature depends on a plugin. Native projects
  (Android Studio, Xcode) still have to be opened to build and sign the app.

**PWA**

- For: cheapest and fastest. No store review. A link in WhatsApp is enough to
  start using it.
- Against: the least access to device features. Push notifications are the
  weak point, and customers expect to find a shop's app in Google Play.

## The choice: Capacitor

Three reasons:

1. **One React codebase for Android, iOS and the web.** The developer already
   writes React. The prototype in this repository is the same code that would
   go inside the Capacitor shell, so nothing is thrown away. Native would mean
   two codebases, and React Native or Flutter would mean rewriting the UI.

2. **It gives the phone features this app needs, and a PWA does not give them
   reliably.** Soko Fresh needs GPS and push notifications. Capacitor has a
   plugin for each, and a Network plugin for the offline message. A PWA has
   GPS, but push is its weakest feature, and the "rider is on the way" message
   is the one the business depends on.

3. **Lists and forms do not need native speed, and the business needs a store
   listing.** The screens are a product list, a basket, a form and a status
   page, which a WebView handles well. Capacitor apps are real apps that
   Google Play and the App Store accept, and that is where customers look.

### What would change the decision

- If the shop only wanted a quick trial with a few customers, a **PWA** would
  be enough to start. The prototype already has a web app manifest, so that
  path stays open.
- If the app later needed a live map with smooth rider tracking and heavy
  animation, **React Native or Flutter** would be worth the rewrite.

## Layer diagram of the chosen architecture

```mermaid
flowchart TB
  subgraph phone["Customer's phone (Android or iOS)"]
    direction TB
    react["<b>React app</b> (Vite build)<br/>Shop, Basket, Checkout and Order screens"]
    webview["<b>WebView</b><br/>browser engine inside the app that shows the web code"]
    bridge["<b>Capacitor bridge</b><br/>passes plugin calls from JavaScript to native code"]
    subgraph plugins["Native plugins (Kotlin on Android, Swift on iOS)"]
      direction LR
      geo["Geolocation"]
      push["Push Notifications"]
      net["Network"]
      prefs["Preferences"]
    end
    os["<b>Android / iOS</b><br/>operating system and hardware:<br/>GPS, notification tray, mobile data, storage"]
    react --> webview --> bridge --> plugins --> os
  end

  api["Soko Fresh server (not built)<br/>products, orders, riders"]
  pushsvc["Push services<br/>Firebase Cloud Messaging / Apple Push Notification service"]

  react -- "HTTPS requests" --> api
  api -- "order status changed" --> pushsvc
  pushsvc -- "notification" --> push
```

How to read it, top to bottom:

- The **React app** is the code in `src/`. It never touches the hardware
  itself.
- The **WebView** displays that code, like a browser without an address bar.
- When the app calls a plugin, for example to get the position, the
  **Capacitor bridge** passes the call to native code.
- The **native plugin** asks Android or iOS, which shows the permission prompt
  and reads the GPS chip. The answer travels back up the same way.
- Outside the phone, a **server** would store products and orders, and a
  **push service** would deliver "rider on the way" to the Push Notifications
  plugin.

### What exists today and what does not

| Layer | In this repository? |
|---|---|
| React app | Yes: the prototype |
| WebView, bridge, native plugins | **No.** Capacitor is not installed yet. In the prototype the browser's own `navigator.geolocation` and `navigator.onLine` stand in for the Geolocation and Network plugins |
| Server and push service | **No.** Products are a fixed list in `src/products.ts`, and no order is sent anywhere |

The diagram was checked by rendering it with the Mermaid command-line tool.
The rendered picture is saved as
[docs/architecture-layers.png](docs/architecture-layers.png), in case Mermaid
does not display where you are reading this. One thing to know when reading
it: Mermaid draws the three arrows that cross the edge of the phone to and
from the phone box as a whole. "HTTPS requests" starts at the React app, and
"notification" ends at the Push Notifications plugin.
