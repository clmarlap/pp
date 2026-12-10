# PingPod Scoreboard

Open `index.html` on a computer for a quick demo with a keyboard or the on-screen buttons. Use the hosted version below for the iPad Home Screen app and offline play.

## Publish with GitHub Pages

1. Sign in at [GitHub](https://github.com) or create a free account. Create a new **public** repository called `pingpod-scoreboard`. Initialize it with a README so it has a `main` branch.
2. In that repository, select **Add file → Upload files**. Upload these five files to the top level and commit to `main`: `index.html`, `manifest.webmanifest`, `sw.js`, `icon.png` and `icon-512.png`. If you downloaded the ZIP, extract it first and upload the five files themselves.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.
4. When the deployment finishes, open the address shown in **Settings → Pages**. For the suggested repository name it will look like `https://YOUR-USERNAME.github.io/pingpod-scoreboard/`.

[GitHub's publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Install on the iPad

1. With the receiver already paired as a Bluetooth keyboard, open your published address in **Safari** on the iPad.
2. Tap **Share**, then **Add to Home Screen**. Look under **View More** if needed. Turn on **Open as Web App** if offered, then tap **Add**.
3. Launch the new icon while online once so it can cache the scoreboard. On subsequent opens you can score offline once the cache is ready. For a quick check, close the app, turn off Wi-Fi while leaving Bluetooth on, and reopen it.
4. Keep the scoreboard in the foreground while playing. Landscape gives it more room. On browsers that support webpage fullscreen, the **Fullscreen** button also works.

[Apple's iPad Home Screen instructions](https://support.apple.com/guide/ipad/open-as-web-app-ipad8f1f7a29/ipados)

## Score a match

- Choose **New match** to enter player names, choose best of 3, 5 or 7, and specify who serves first. The scoreboard starts with Player 1 serving in a best-of-3 match.
- Games are to 11, win by two. First serve alternates by game. Serve switches every two points and every point from 10–10. Tap **Next game** when both players are ready.
- To use **Sucker’s rule**, select it under **Serving rule** in **New match**. The trailing player serves every rally while their opponent is one point from winning a game. At a tie, regular rotation resumes. This setting applies to every game in that match. Standard serving is the default.
- Choose **Random each rally** to have the scoreboard pick the server at the start of each game and after each point, including at deuce. The same player can be picked on consecutive rallies. Undo and reopening the app restore the existing pick for that rally.
- The minus keys remove the latest point from the selected player in the displayed game. The red **undo** keys remove the latest remaining point. Immediately after **Next game**, undo can reopen the previous game for a correction.
- If removing a point from the loser of a finished deuce game means the game should have ended one rally sooner, the scoreboard also removes the winner's extra point. For example, correcting 12–10 on the losing side gives 11–9.
- Completed matches appear automatically in **History & stats**. Correcting the match-winning point updates both history and stats. Finished matches and active scores are stored locally in the browser or installed web app. Keep using the same installed app and URL to access that data. Clearing its storage removes records.

| Physical button | Key | Action |
| --- | --- | --- |
| Player 1 green and referee P1+ | A | Add Player 1 point |
| Player 2 green and referee P2+ | K | Add Player 2 point |
| Referee P1− | Q | Remove Player 1 point |
| Referee P2− | P | Remove Player 2 point |
| Either player red | Z | Undo most recent point |

## Verify all eight physical buttons

From 0–0, press Player 1 green, Player 2 green, referee P1+, referee P2+, referee P1−, referee P2−, Player 1 red, then Player 2 red. The score should read **1–0, 1–1, 2–1, 2–2, 1–2, 1–1, 1–0, 0–0**. Close any scoreboard dialog before the test. This uses the firmware and Bluetooth pairing you already have.

