---
title: "An Animatronic Hello World"
date: 2026-12-06
slug: an-animatronic-hello-world
unlisted: false
tags: ["robot", "animatronics", "esp32", "3d print", "voice", "ai"]
---

<link rel="stylesheet" href="an-animatronic-hello-world/authorship.css">
<script defer src="an-animatronic-hello-world/authorship.js"></script>

<div class="au-toolbar" id="au-toolbar">
<span class="au-summary">71% human, 29% AI</span>
<span class="au-sep">&middot;</span>
<button type="button" id="au-toggle" aria-pressed="false">Highlight the AI parts</button>
<span class="au-legend"><span class="au-key au-ai">AI</span> <span class="au-key au-both">Both</span></span>
<span class="au-sep">&middot;</span>
<a href="an-animatronic-hello-world-who-made-what.html">How it was made</a>
</div>

<span class="au au-ben" title="Human · written Dec 7">I like robots, and had a great excuse to build an uncanny-valley robotic [Jeff Probst](building-robotic-jeff-probst.html) in 2025 for a gameshow with friends.</span> <span class="au au-ben" title="Human · written Nov 27">It took me many many iterations to get the eyes, arm, and mouth mechanisms working (not to mention voice and personality).</span>  <span class="au au-both" title="Both · 28% AI · written Dec 7">When I started the project, I was surprised there wasn't some existing Chuck E.</span> <span class="au au-both" title="Both · 5% AI · written Dec 7">Cheese [/r/shittyrobots](https://www.reddit.com/r/shittyrobots/) version of this project to start from, so have been slowly working toward building that myself.</span>

<a href="an-animatronic-hello-world/jeffbot-original.jpg"><img src="an-animatronic-hello-world/jeffbot-original.jpg" width="450" alt="jeffbot original"></a>

<span class="au au-ben" title="Human · written Nov 27">To turn JeffBot into a shareable project, the first goal was making him out of 3d printed parts, rather than wood and whatever I could find.</span> <span class="au au-ben" title="Human · written Dec 6">The second goal was moving to a server client model, to make it a bit more scalable and much easier to set up.</span> <span class="au au-both" title="Both · 8% AI · written Dec 7">JeffBot was built for a nearly-offline case, but that makes it much more complex and will almost never be needed for community projects.</span>

<span class="au au-ben" title="Human · written Dec 6">Moving to server driven actions also unlocks another dream.</span> <span class="au au-both" title="Both · 4% AI · written Dec 7">Since an Alexa hackathon in 2017, I have yearned for a troupe of robot pals to act out plays with and perform for me.</span> <span class="au au-ben" title="Human · written Dec 7">I can't articulate why that idea amuses me, but it likely comes from the magical moment animatronics transition from machines, to things that actually feel a bit alive.</span> <span class="au au-ben" title="Human · written Dec 7">Sometimes, just randomizing a flapping panel is all our brain needs to believe it's a jaw.</span> <span class="au au-ben" title="Human · written Dec 7">Finding the minimal coordination needed for this is quite fascinating for me, and I've been curious if the bar goes down or up for groups of shitty robots.</span>

<span class="au au-ben" title="Human · written Dec 7">Heres a good idea of how it went:</span>

<span class="au au-ai" title="AI · written Dec 7"><div class="au-video"><iframe src="https://www.youtube-nocookie.com/embed/KDMqT96bWl0" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div></span>

## <span class="au au-ben" title="Human · written Nov 27">What this project contains</span>

<span class="au au-ben" title="Human · written Dec 7">The full project is a group of animatronic characters, interacting with spoken language via a server, and collaborating in their responses.</span> <span class="au au-ben" title="Human · written Dec 7">It's made up of subprojects however, that may be useful on their own:</span>
1. <span class="au au-ben" title="Human · written Dec 7">The Robot Mechanisms: The 3d models alone demonstrate some absurdly simple robotic mechanisms for animatronics.</span> <span class="au au-ben" title="Human · written Dec 7">Lots of room to experiment and modify!</span>
2. <span class="au au-ben" title="Human · written Dec 7">The Client/Server Relationship: Treating the heads as a thin client, talking to a smart server, matches the Voice Assistant architectures behind Alexa and Google Home.</span> <span class="au au-ben" title="Human · written Dec 7">This project shares an interface to control connected mechanical devices that are listening and reacting.</span>
3. <span class="au au-ben" title="Human · written Dec 7">The Robot Brains: Also hosted on the server, is the orchestration logic to listen, decide who/when/what to respond, and several optimizations for this goal.</span> <span class="au au-ben" title="Human · written Nov 27">There is speech detection, text-to-speech caching, filler phrases to hide latency, and more.</span> <span class="au au-ben" title="Human · written Dec 7">This alone could be the starting point for your own personal assistant.</span>

<span class="au au-ben" title="Human · written Nov 27">If I did a good job writing this guide, and building this project, you should be free to pick and choose any of these components.</span> <span class="au au-ben" title="Human · written Nov 27">My goal is to save dear readers time in building their own animatronic friends, to bring more silliness and building for the sake of it into the world.</span> <span class="au au-ben" title="Human · written Nov 27">The best case scenario is, some of you contribute back, and I get some cool new capabilities for my robots too!</span>

## <span class="au au-ben" title="Human · written Nov 27">AI Usage Disclosure</span>

<span class="au au-ben" title="Human · written Dec 6">In the modern era, there are mixed camps when it comes to building with AI.</span> <span class="au au-ben" title="Human · written Dec 6">In my experience, it makes a much wider scope do-able with one builder.</span> <span class="au au-ben" title="Human · written Dec 6">It also makes some of the accomplishments feel hollow, and some of the old joy of problem solving has sadly vanished.</span> <span class="au au-ben" title="Human · written Dec 6">But AI has unlocked a breadth of new possibilities as well.</span>  <span class="au au-ben" title="Human · written Dec 6">So while I *can* do most of this project by hand, I have had AI assistance many steps along the way as well.</span>

<span class="au au-both" title="Both · 9% AI · written Dec 7">So I thought I'd track meticulously how this project was completed.</span> <span class="au au-both" title="Both · 37% AI · written Dec 6">So on the [Cyber Omelette version of this post](an-animatronic-hello-world.html), I have added an overlay showing what is entirely human, AI/Human collaboration, and purely AI.</span> <span class="au au-ben" title="Human · written Dec 7">This will reveal insights into where I leaned on machines, and where I spent the most time thinking.</span> <span class="au au-both" title="Both · 10% AI · written Dec 7">I also have a companion post [Human vs AI](an-animatronic-hello-world-who-made-what.html)  (AI generated) breaking down in more detail the ratios and types of collaborations, with examples from my conversations while building.</span>

<span class="au au-ben" title="Human · written Dec 6">I am **very** curious to see how transparency in this regard goes.</span> <span class="au au-both" title="Both · 4% AI · written Dec 7">Running a second project like this against my other already-pointless-and-time-consuming projects is also a great example of how AI lets us do more.</span> <span class="au au-ben" title="Human · written Dec 7">I lose the thrill of coding this by hand, but the project does get bigger and more ambitious.</span>

<span class="au au-ben" title="Human · written Dec 7">But enough on that endless discussion...</span> <span class="au au-ben" title="Human · written Dec 7">let's get to the real deal!</span>

# <span class="au au-ben" title="Human · written Dec 7">Building Your First Animatronic Friend</span>
## <span class="au au-ben" title="Human · written Dec 7">1. Print and Assemble the Head</span>

<span class="au au-ben" title="Human · written Nov 27">The models for this are hosted on [Thingiverse](https://www.thingiverse.com/thing:7441561/files) and maybe more to come.</span> <span class="au au-ben" title="Human · written Nov 27">It consists of a few key pieces:</span>
1. <span class="au au-ben" title="Human · written Nov 27">The main body.</span> <span class="au au-ben" title="Human · written Nov 27">This is the largest print, with slots for the servos, and some misc things you can attach a speaker or PCB to.</span>
2. <span class="au au-ben" title="Human · written Nov 27">The Jaw.</span> <span class="au au-ben" title="Human · written Nov 27">A claw hinge that snaps onto the main body.</span>
3. <span class="au au-ben" title="Human · written Nov 27">The Eye Roll.</span> <span class="au au-ben" title="Human · written Nov 27">The pictures of the eyes get taped on here.</span>
4. <span class="au au-ben" title="Human · written Nov 27">The Claws.</span> <span class="au au-ben" title="Human · written Nov 27">These two claws go on either side of the eye roll, and one gets screwed or glued to the servo horn.</span>

<a href="an-animatronic-hello-world/build-parts-laid-out.jpg"><img src="an-animatronic-hello-world/build-parts-laid-out.jpg" width="480" alt="build parts laid out"></a>

1. <span class="au au-both" title="Both · 22% AI · written Dec 6">Screw the servo horn onto the claw with the servo horn inlay (you may need to pry with a knife after printing)</span>

<a href="an-animatronic-hello-world/build-01-claw-and-servo-horn.jpg"><img src="an-animatronic-hello-world/build-01-claw-and-servo-horn.jpg" width="480" alt="build 01 claw and servo horn"></a>

2. <span class="au au-ai" title="AI · written Nov 28">Fit the eye servo to the claw.</span>

<a href="an-animatronic-hello-world/build-02-servo-on-claw.jpg"><img src="an-animatronic-hello-world/build-02-servo-on-claw.jpg" width="480" alt="build 02 servo on claw"></a>

3. <span class="au au-ai" title="AI · written Nov 28">Slide the servo and claw into one end of the eye roll.</span> <span class="au au-ai" title="AI · written Nov 28">The second claw goes in the other end as the idler.</span>

<a href="an-animatronic-hello-world/build-03-servo-into-eye-roll.jpg"><img src="an-animatronic-hello-world/build-03-servo-into-eye-roll.jpg" width="480" alt="build 03 servo into eye roll"></a>

4. <span class="au au-ai" title="AI · written Nov 28">On the main body, the two uprights take yellow caps that hold the roll in place.</span>

<a href="an-animatronic-hello-world/build-04-chassis-with-caps.jpg"><img src="an-animatronic-hello-world/build-04-chassis-with-caps.jpg" width="480" alt="build 04 chassis with caps"></a>

5. <span class="au au-both" title="Both · 30% AI · written Dec 6">Drop the roll into the uprights, manoeuvring the servo into its slot first, and then snapping in the axle side</span>

<a href="an-animatronic-hello-world/build-05-cap-clips-on.jpg"><img src="an-animatronic-hello-world/build-05-cap-clips-on.jpg" width="480" alt="build 05 cap clips on"></a>

<a href="an-animatronic-hello-world/build-06-eye-roll-mounted.jpg"><img src="an-animatronic-hello-world/build-06-eye-roll-mounted.jpg" width="480" alt="build 06 eye roll mounted"></a>

6. <span class="au au-both" title="Both · 61% AI · written Nov 28">Place the jaw servo into the slot in the middle of the base.</span>

<a href="an-animatronic-hello-world/build-07-jaw-servo.jpg"><img src="an-animatronic-hello-world/build-07-jaw-servo.jpg" width="480" alt="build 07 jaw servo"></a>

7. <span class="au au-both" title="Both · 23% AI · written Dec 6">Snap the jaw plate hinge into the axle in front of the supports.</span>

<a href="an-animatronic-hello-world/build-08-jaw-plate.jpg"><img src="an-animatronic-hello-world/build-08-jaw-plate.jpg" width="480" alt="build 08 jaw plate"></a>

8. <span class="au au-both" title="Both · 81% AI · written Nov 28">Cut a piece of stiff wire, and link the jaw servo's horn to the tab on the jaw plate, so the plate drops when the servo turns.</span>

<a href="an-animatronic-hello-world/build-09-jaw-wire-linkage.jpg"><img src="an-animatronic-hello-world/build-09-jaw-wire-linkage.jpg" width="480" alt="build 09 jaw wire linkage"></a>

9. <span class="au au-ben" title="Human · written Dec 7">Print your character from the server (see [Creating your First Character](#creating-your-first-character)), cut along the dotted lines, and glue the face onto the face plate and the jaw onto the jaw flap.</span>

<a href="an-animatronic-hello-world/face-01-printed-sheets.jpg"><img src="an-animatronic-hello-world/face-01-printed-sheets.jpg" width="480" alt="face 01 printed sheets"></a>

10. <span class="au au-ben" title="Human · written Dec 7">Before glueing the eye strip, wrap it onto the eye roll and spin the eye-roll servo by hand while it's assembled.</span> <span class="au au-ben" title="Human · written Dec 7">Make sure the eye expressions map to the extreme ends of the servo's range of motion (you calibrate this further in the server).</span>

<a href="an-animatronic-hello-world/face-02-assembled.jpg"><img src="an-animatronic-hello-world/face-02-assembled.jpg" width="480" alt="face 02 assembled"></a>

## <span class="au au-ben" title="Human · written Nov 27">2. Connecting to a Microcontroller</span>

<span class="au au-ben" title="Human · written Dec 7">I started this project with a Raspberry Pi, and then moved to an M5 Atom stack with a speaker soldered on.</span> <span class="au au-ben" title="Human · written Dec 7">From there, I got a custom PCB printed, which was my final form for the heads.</span> <span class="au au-ai" title="AI · written Dec 7">The board files are now in the repo, and I'm gauging interest in a bulk run (see [Getting a Board](#getting-a-board)).</span> <span class="au au-both" title="Both · 32% AI · written Dec 7">But since not everyone wants to order a PCB, I am also sharing the steps to hack your M5 Atom stack, in addition to the custom PCB path.</span>

### <span class="au au-ben" title="Human · written Nov 27">2a. Off-The-Shelf Atom Micro</span>

<span class="au au-ben" title="Human · written Nov 27">I really like the [M5Stack Atom](https://www.mouser.ca/c/?m=M5Stack&series=ATOM) microcontroller, as it comes with a speaker and mic already onboard.</span> <span class="au au-ben" title="Human · written Nov 27">It's ESP based as well, with a few GPIO inputs.</span> <span class="au au-ben" title="Human · written Nov 27">The main challenge though, is the speaker is just too quiet.</span>

<span class="au au-ben" title="Human · written Nov 27">I got around this by opening up the Atom, cutting off the existing speaker wires, and just attaching a new louder speaker.</span> <span class="au au-ben" title="Human · written Nov 27">The setup goes something like this:</span>

<span class="au au-ben" title="Human · written Nov 27">The parts you will need are:</span>
1. <span class="au au-both" title="Both · 66% AI · written Nov 27">M5Stack Atom Echo ([C008-C](https://www.mouser.com/ProductDetail/170-C008-C), Mouser 170-C008-C)</span>
2. <span class="au au-both" title="Both · 80% AI · written Nov 27">USB 5v Power Supply: I used a [WeeFancy 10,000 mAh battery pack](https://link.amazon/B07f5gMaw), so the head runs without a wall plug</span>
3. <span class="au au-both" title="Both · 91% AI · written Nov 27">USB-C breakout boards, to tap 5V and GND off the supply ([10-pack](https://link.amazon/B04GmdgMZ))</span>
4. <span class="au au-both" title="Both · 94% AI · written Nov 27">Speaker, 4 Ohm 3 Watt: the [Adafruit 1314](https://www.adafruit.com/product/1314) (3", Mouser 485-1314), or the smaller [PATIKIL minis](https://link.amazon/B0gy6Bvu4) (4-pack)</span>
5. <span class="au au-ben" title="Human · written Nov 27">Soldering Iron, some spare wires</span>

<details><summary><strong>Upgrading the Speaker</strong></summary>

<span class="au au-ben" title="Human · written Nov 27">If you open the Atom up, you'll see the speaker wires quite obviously.</span> <span class="au au-both" title="Both · 2% AI · written Nov 27">Simply pull those off, and solder on two new wires off the positive and negative terminals:

<a href="an-animatronic-hello-world/atom-echo-speaker-wires-soldered.jpg"><img src="an-animatronic-hello-world/atom-echo-speaker-wires-soldered.jpg" width="480" alt="atom echo speaker wires soldered"></a>

Then connecting these new extended wires to your 4 Ohm speaker will give much louder sound!</span>

</details>
<span class="au au-ben" title="Human · written Dec 7">>
> <a href="an-animatronic-hello-world/wiring-atom-echo-speaker-usb-c.jpg"><img src="an-animatronic-hello-world/wiring-atom-echo-speaker-usb-c.jpg" width="480" alt="wiring atom echo speaker usb c"></a></span>

<details><summary><strong>Connecting the Power</strong></summary>

<span class="au au-ben" title="Human · written Nov 27">Because the ESP32 doesn't output enough power on its own, you'll want to get an external power supply.</span> <span class="au au-ben" title="Human · written Nov 27">I found a USB one that allows a single input however, with multiple devices powered.</span> <span class="au au-both" title="Both · 80% AI · written Nov 27">Using a USB-C breakout board, solder two wires to its VBUS (5V) and GND pads.</span> <span class="au au-ben" title="Human · written Nov 28">These can then be plugged into the 5V and GND pins on the Atom.</span>  <span class="au au-ben" title="Human · written Nov 28">The servos should also take their power directly from the USB power supply, rather than the Atom Pins.</span> <span class="au au-ben" title="Human · written Nov 28">I do this by using a small breadboard with the direct USB power POS and GND.</span> <span class="au au-ben" title="Human · written Nov 28">Servo power is pulled from the breadboard.</span>

</details>
<span class="au au-both" title="Both · 11% AI · written Nov 28">>
> <a href="an-animatronic-hello-world/wiring-diagram-atom-echo.jpg"><img src="an-animatronic-hello-world/wiring-diagram-atom-echo.jpg" width="600" alt="wiring diagram atom echo"></a>
>
> <a href="an-animatronic-hello-world/wiring-breadboard-power.jpg"><img src="an-animatronic-hello-world/wiring-breadboard-power.jpg" width="480" alt="wiring breadboard power"></a>
>
> Sharing the same power supply means you get a common ground for the servos, and the Atom as well, which is needed for a clean servo signal.</span> <span class="au au-both" title="Both · 12% AI · written Nov 28">If you're finding noise or restarts as well, you can also add a capacitor across the 5V and GND inputs for the servo power rail.</span> <span class="au au-ben" title="Human · written Nov 28">I only did this on my Pumpkin robot however (see the [demo below](#multiple-heads-multiple-robot-mechanisms)), and didn't need it for the 3d printed ones.</span> <span class="au au-both" title="Both · 47% AI · written Nov 28">The custom board has a 470 µF one built in too, so gets taken care of automatically.</span>

<details><summary><strong>Connecting the Motors</strong></summary>

<span class="au au-ben" title="Human · written Nov 27">To connect the motors, you simply need to find the right pins to match your firmware.</span> <span class="au au-both" title="Both · 5% AI · written Nov 27">If you follow what is in my repo, you'll want the eyes on **G25** and the mouth on **G21**.</span>

</details>
<span class="au au-both" title="Both · 75% AI · written Nov 27">>
> Each SG90 has three wires:
>
> | Servo wire | Goes to |
> | --- | --- |
> | Orange (signal) | G21 for the jaw, G25 for the eyes |
> | Red (5V) | 5V from your supply |
> | Brown (ground) | GND, shared with the Atom |
>
> A few gotchas I hit along the way:
> - **Don't borrow the audio pins.** G19, G22, G23 and G33 run the Atom Echo's mic and speaker, using those can mess with the playback and speaker outputs, so should be avoided.</span>
<span class="au au-both" title="Both · 96% AI · written Nov 27">> - **The Grove port works too.** It has 5V, GND and two more pins, which is handy if you'd rather not solder to the header.</span> <span class="au au-both" title="Both · 95% AI · written Nov 27">I soldered dupont wires onto the end of a Grove extension cable in the [Pumpkin version](#multiple-heads-multiple-robot-mechanisms) of this.</span>
<span class="au au-both" title="Both · 16% AI · written Nov 27">> - **Don't worry about exact servo angles.** - I leave the servo horn roughly in the middle, and on the SG90s just feel by hand it has some range.</span> <span class="au au-ben" title="Human · written Nov 27">Both the mouth and eyes can be calibrated after install, or adjusted if needed pretty easily.</span>

<details><summary><strong>Installing the Firmware</strong></summary>

<span class="au au-ben" title="Human · written Nov 28">For the firmware, I kept the instructions as minimal as possible.</span> <span class="au au-ben" title="Human · written Nov 28">I want my server to do the thinking, so the microcontrollers focus on simply streaming audio to the server, playing audio back from the server, and driving the motors from the server.</span>

</details>
<span class="au au-both" title="Both · 18% AI · written Nov 28">>
> Once flashed, you should see a "Robo Head Setup" wifi network appear as well.</span> <span class="au au-ben" title="Human · written Nov 28">This lets you connect the device to your own wifi, and send local-network commands instead of USB.</span> <span class="au au-ben" title="Human · written Nov 28">There is also a field to connect to a server, so if you host an instance of my medusa server, you should update the server field accordingly.</span>
<span class="au au-both" title="Both · 70% AI · written Nov 27">> The status LED tells you where it's at:
>
> | Colour | Meaning |
> | --- | --- |
> | Yellow | Wi-Fi setup hotspot is open |
> | Red | Joining Wi-Fi |
> | Orange | On Wi-Fi, looking for the server |
> | Green | Connected; talk to it |
> | Purple | Updating over Wi-Fi |
>
> **Flashing**
> The M5Stack Firmware can be found under the `firmware/atom` folder in my [Egg Town Animatronics repo](https://github.com/benrules2/Egg-Town-Animatronics).</span> <span class="au au-ben" title="Human · written Nov 28">I like to use VSCode with the PlatformIO extension to flash the device.</span> <span class="au au-both" title="Both · 64% AI · written Nov 27">To flash it, install [PlatformIO](https://platformio.org/install) (the VS Code extension is easiest), then:
>
> ```bash
> git clone https://github.com/benrules2/Egg-Town-Animatronics.git egg-town-animatronics
> cd egg-town-animatronics/firmware
> cp .env.example .env   # set ROBOT_HEAD_OTA_PASSWORD to any random string
> cd atom
> pio run -t upload
> ```
>
> **First test: the echo server.** Before any AI, check the mic, Wi-Fi and speaker with the starter server.</span> <span class="au au-both" title="Both · 69% AI · written Nov 28">It just repeats what it hears:
>
> ```bash
> cd egg-town-animatronics/server/starter
> python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
> .venv/bin/python server.py --echo
> ```
>
> The head finds it on your network by itself.</span> <span class="au au-ai" title="AI · written Nov 28">When the LED goes green, say something and it should say it back.</span> <span class="au au-ai" title="AI · written Nov 28">If it's stuck on orange, check the head and the computer are on the same network (on macOS, allow Python through the firewall when asked).</span>

<details><summary><strong>Extras: Wi-Fi Updates and Command Line</strong></summary>

<span class="au au-both" title="Both · 52% AI · written Nov 27">**Updates over Wi-Fi**
After the first USB flash you never need to plug it in again.</span> <span class="au au-both" title="Both · 81% AI · written Nov 27">From `firmware/atom`: each head names itself `robo-head-` plus the last four characters of its MAC address (printed on the serial log at boot):

```bash
pio run -e ota -t upload --upload-port robo-head-xxxx.local
```

**Sending it commands from the command line**
The head doesn't take commands directly.</span> <span class="au au-ai" title="AI · written Nov 27">It only talks to the server, and the server has a small HTTP API on port 8080.</span> <span class="au au-ai" title="AI · written Nov 28">These commands need the full server (`server/medusa`, more on that in the next part).</span> <span class="au au-ai" title="AI · written Nov 28">The starter server above doesn't have this API.</span> <span class="au au-both" title="Both · 79% AI · written Nov 27">With it running, you can make a head talk from any terminal on your network:

```bash
# list the heads the server knows about (the "id" is each head's MAC)
curl http://<server-ip>:8080/api/state

# make every head say something
curl -X POST http://<server-ip>:8080/api/say -d '{"text": "Hello world, I am a robot head"}'

# just one head, or all of them at once in unison
curl -X POST http://<server-ip>:8080/api/say -d '{"text": "Only me", "head": "<id>"}'
curl -X POST http://<server-ip>:8080/api/say -d '{"text": "We are one", "together": true}'

# everyone stop talking
curl -X POST http://<server-ip>:8080/api/stop -d '{}'
```
</span>

</details>

### <span class="au au-ben" title="Human · written Nov 27">2b. Custom PCB Board</span>

<span class="au au-both" title="Both · 37% AI · written Dec 7">To make my life easier, I decided to try my hand at a custom PCB order.</span> <span class="au au-ben" title="Human · written Dec 7">I wanted something with USB power supply onboard that could power the servos and an ESP32.</span> <span class="au au-both" title="Both · 14% AI · written Dec 7">I also wanted a mic, and speaker output, and had the opportunity to include a capacitor (470 µF) on the power rail to smooth out the servo power.</span>

<span class="au au-both" title="Both · 7% AI · written Nov 27">It's all the pieces used in the "off-the-shelf" version, but baked into one board.</span> <span class="au au-ben" title="Human · written Nov 27">What I love about it is there is a single input for power, four slots for servos with enough current to drive them, as well as a mic and powerful speaker output built in.</span> <span class="au au-ben" title="Human · written Nov 27">It's also got a full ESP32 with all the headers to go with it, so extending with more LEDs / sensors / etc is very doable.</span>

<span class="au au-both" title="Both · 43% AI · written Nov 27">It's also a bit beefier in terms of ram than the ESP-pico, with 8MB of PSRAM available vs none on the Atom's ESP32-PICO (it only has about 520 KB of built-in RAM).</span> <span class="au au-ben" title="Human · written Nov 27">That gives more space for more on-device buffering and streaming, changing the math on interacting with the server when internet is sketch.</span>

<a href="an-animatronic-hello-world/echo-s3-custom-board.jpg"><img src="an-animatronic-hello-world/echo-s3-custom-board.jpg" width="480" alt="echo s3 custom board"></a>

<span class="au au-ben" title="Human · written Nov 27">Here is how I wire into this custom PCB:</span>

| | <span class="au au-ai" title="AI · written Nov 27">Atom Echo</span> | <span class="au au-ai" title="AI · written Nov 27">Custom board</span> |
| --- | --- | --- |
| <span class="au au-ai" title="AI · written Nov 27">Jaw servo</span> | <span class="au au-ai" title="AI · written Nov 27">G21</span> | <span class="au au-ai" title="AI · written Nov 27">J4 (GPIO10)</span> |
| <span class="au au-ai" title="AI · written Nov 27">Eye servo</span> | <span class="au au-ai" title="AI · written Nov 27">G25</span> | <span class="au au-ai" title="AI · written Nov 27">J5 (GPIO11)</span> |
| <span class="au au-ai" title="AI · written Nov 27">Spare servo headers</span> | <span class="au au-ai" title="AI · written Nov 27">none</span> | <span class="au au-ai" title="AI · written Nov 27">J6 and J7</span> |
| <span class="au au-ai" title="AI · written Nov 27">Power</span> | <span class="au au-ai" title="AI · written Nov 27">Atom's USB + external 5V for the servos</span> | <span class="au au-ai" title="AI · written Nov 27">One 5V / 3A USB-C supply</span> |
| <span class="au au-ai" title="AI · written Nov 27">Speaker</span> | <span class="au au-ai" title="AI · written Nov 27">Soldered onto the Atom's speaker pads</span> | <span class="au au-ai" title="AI · written Nov 27">Plugs into J2 (SPK)</span> |

<span class="au au-ai" title="AI · written Nov 28">Each servo header has three pins, marked on the board: **G** (ground, brown wire) nearest the J label, then **+** (5V, red), then **S** (signal, orange).</span> <span class="au au-ai" title="AI · written Nov 28">The firmware calls J4 to J7 "S1" to "S4".</span>

<a href="an-animatronic-hello-world/wiring-diagram-echo-s3.jpg"><img src="an-animatronic-hello-world/wiring-diagram-echo-s3.jpg" width="600" alt="wiring diagram echo s3"></a>

<a href="an-animatronic-hello-world/custom-board-wired-in-head.jpg"><img src="an-animatronic-hello-world/custom-board-wired-in-head.jpg" width="480" alt="custom board wired in head"></a>

#### <span class="au au-ai" title="AI · written Dec 7">Getting a Board</span>

<span class="au au-both" title="Both · 53% AI · written Dec 7">I'm collecting interest on a bulk run of these boards, so if you want one please fill out the [interest form](https://docs.google.com/forms/d/e/1FAIpQLSf1oQISc4A6ok8PYgnak2ydWfCsZbL1rQXrDIhA1WcpGZMKwQ/viewform) and I'll be in touch if it goes ahead.</span> <span class="au au-both" title="Both · 33% AI · written Dec 7">I'm also sharing the [Gerber files](https://github.com/benrules2/Egg-Town-Animatronics/blob/main/hardware/echo-s3/echo-s3_gerbers.zip) in the repo, which I used to place my order with JLCPCB.</span> <span class="au au-ben" title="Human · written Dec 7">So if you want to order your own, go right ahead.</span> <span class="au au-ai" title="AI · written Dec 7">The [echo-s3 folder](https://github.com/benrules2/Egg-Town-Animatronics/tree/main/hardware/echo-s3) has the ordering steps and the full pin map.</span> <span class="au au-ai" title="AI · written Dec 7">My last run from JLCPCB was $35.83 CAD for 5 boards, shipping included.</span> <span class="au au-both" title="Both · 41% AI · written Dec 7">The board files are CC BY-NC-SA 4.0, so build and remix away, just please don't become a commercial juggernaut and laugh at me from your yacht of animatronic friends.</span>

<details><summary><strong>Custom Board Firmware</strong></summary>

<span class="au au-ben" title="Human · written Nov 28">Similar to the M5Stack Atom, for the custom board I recommend VSCode with the PlatformIO extension.</span> <span class="au au-both" title="Both · 25% AI · written Dec 7">To flash it, install [PlatformIO](https://platformio.org/install) (the VS Code extension is easiest), then run the following while connected to the board's USB port (note the `/s3` directory):

```bash
git clone https://github.com/benrules2/Egg-Town-Animatronics.git egg-town-animatronics
cd egg-town-animatronics/firmware
cp .env.example .env   # set ROBOT_HEAD_OTA_PASSWORD to any random string
cd s3
pio run -t upload
```

The echo server test from 2a works the same way here, and is a good first check.</span>

</details>

<details><summary><strong>Wifi Setup</strong></summary>

<span class="au au-both" title="Both · 16% AI · written Nov 28">Wifi setup for the custom board is on by default when no network is known, or can be toggled by pressing the BOOT button for 1s within the first 3s of power up.</span> <span class="au au-ben" title="Human · written Nov 28">The LED will turn yellow when in pairing mode.</span>

</details>

<details><summary><strong>Special Note on Mic Levels</strong></summary>

<span class="au au-ben" title="Human · written Nov 28"> The mic onboard this device auto calibrates the levels when you first speak.</span> <span class="au au-ben" title="Human · written Nov 28">If your head can't hear anything you say, you may need to adjust the MIC_SHIFT in `s3/src/config.h`.</span> <span class="au au-ben" title="Human · written Nov 28">This has always worked out-of-the-box for me, but rooms with very different acoustics may still need adjusting.</span>

</details>

# <span class="au au-ben" title="Human · written Nov 28">Creating your First Character</span>

### <span class="au au-ben" title="Human · written Nov 28">By Hand</span>

<span class="au au-ben" title="Human · written Nov 28">So you've probably spotted how this will work.</span> <span class="au au-ben" title="Human · written Nov 28">The face plate takes a picture of a face.</span> <span class="au au-ben" title="Human · written Nov 28">The jaw flap gets a printed picture of the jaw.</span> <span class="au au-ben" title="Human · written Nov 28">The eye-roll is perhaps the most mysterious, but this gets 3 different eye expressions at various rotations of the roll.</span>

<span class="au au-ben" title="Human · written Nov 28">Talking -> Jaw Flapping
Blinking -> Spinning the Eyes to a new expression
Speaking -> Streaming Audio to the head</span>

### <span class="au au-ben" title="Human · written Nov 28">Through the Server</span>

<span class="au au-ben" title="Human · written Dec 4">To start your server, checkout the repo, and navigate to the `egg-town-animatronics/server/medusa` directory.</span> <span class="au au-both" title="Both · 6% AI · written Dec 4">In there, you'll find a `run.sh` script, which creates a python `.venv` environment, makes a copy of the `.env` file for your local system, and asks for an [OpenRouter](https://openrouter.ai/workspaces/default/keys) or [Cohere](https://dashboard.cohere.com/welcome/register) API Key.</span> <span class="au au-ben" title="Human · written Dec 4">If keys are not set, you will also be prompted in the browser for this, so it is ok to delay this step.</span>

<div class="au au-both" title="Both · 22% AI · written Dec 4" data-kind="code">

```
git clone https://github.com/benrules2/Egg-Town-Animatronics.git egg-town-animatronics
cd egg-town-animatronics/server/medusa
./run.sh
```

</div>

<span class="au au-ben" title="Human · written Dec 4">If all goes well, you will see:</span>

<div class="au au-ben" title="Human · written Dec 4" data-kind="code">

```
10:28:12 server listening on 0.0.0.0:8765
10:28:12 listening on ws://0.0.0.0:8765/ws
10:28:12 config page at http://localhost:8080 (this computer only; --web-host 0.0.0.0 opens it to the LAN)
10:28:12   virtual heads on the stage at http://localhost:8080/stage
10:28:13 advertising _robohead._tcp at 192.168.0.36:8765

  Medusa is ready: http://localhost:8080
```

</div>

<span class="au au-ben" title="Human · written Dec 4">Now it is time to open http://localhost:8080 and start creating a character.</span>

### <span class="au au-ben" title="Human · written Dec 4">Creating a Character via UI</span>

<span class="au au-ben" title="Human · written Dec 4">With your server running, the home page will look something like the image below.</span> <span class="au au-ben" title="Human · written Dec 4">To create a Character, just navigate to the Characters tab, and follow the steps.</span>

<span class="au au-ben" title="Human · written Dec 4">The creation flow goes something like this:</span>
1. <span class="au au-ben" title="Human · written Dec 4">Name your character, and describe their personality.</span> <span class="au au-ben" title="Human · written Dec 4">This becomes context for the AI calls when you are conversing.</span>
2. <span class="au au-ben" title="Human · written Dec 4">Create a voice.</span> <span class="au au-ben" title="Human · written Dec 4">This can be from a file upload, recording from the microphone, or prompt.</span> <span class="au au-ben" title="Human · written Dec 4">"Text-to-speech" is powered by OmniVoice.</span>
3. <span class="au au-ben" title="Human · written Dec 4">Upload or take a photo, which will make the face of your character (*requires OpenRouter key)</span>
	1. <span class="au au-ben" title="Human · written Dec 4">Once your image is captured, an OpenRouter call will remove the background</span>
	2. <span class="au au-ben" title="Human · written Dec 4">Drag the window to match the eyes</span>
	3. <span class="au au-both" title="Both · 25% AI · written Dec 4">Generate Expressions (this maps to the "eye roll" [STL file on Thingiverse](https://www.thingiverse.com/thing:7441561/files))</span>
	4. <span class="au au-ben" title="Human · written Dec 4">Adjust the mouth slider to fit the animated virtual personality</span>
	5. <span class="au au-ben" title="Human · written Dec 4">Save Character</span>

<a href="an-animatronic-hello-world/character-steps.jpg"><img src="an-animatronic-hello-world/character-steps.jpg" width="480" alt="character steps"></a>

## <span class="au au-ben" title="Human · written Nov 28">Connecting to the Server</span>

<span class="au au-ai" title="AI · written Dec 6 · best guess">So you have a head flashed and a server running.</span> <span class="au au-ai" title="AI · written Dec 6 · best guess">If you followed the build steps already, and flashed your robot head, then there is a good chance it simply starts working with no further setup!</span> <span class="au au-ai" title="AI · written Dec 6 · best guess">Now would be a good time to reboot or power on the robot itself.</span>

<span class="au au-ai" title="AI · written Dec 6 · best guess">If you saw this line when you started the server, you are set:</span>

<div class="au au-ai" title="AI · written Dec 6 · best guess" data-kind="code">

```
advertising _robohead._tcp at <IP_ADDRESS>:8765
```

</div>

<span class="au au-ai" title="AI · written Dec 6 · best guess">Under the hood, the head tries three things, in this order:</span>
1. <span class="au au-ai" title="AI · written Dec 6 · best guess">A fixed server address, if you typed one in on the setup page</span>
2. <span class="au au-ai" title="AI · written Dec 6 · best guess">Any server it can find on your network (the default, and what I use at home)</span>
3. <span class="au au-ai" title="AI · written Dec 6 · best guess">A tunnel host, if nothing turned up on your network after 15 seconds</span>

### <span class="au au-ai" title="AI · written Dec 6 · best guess">Away from Home</span>

<span class="au au-ai" title="AI · written Dec 6 · best guess">My heads can also reach my server when they leave the house, through a [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/).</span> <span class="au au-ai" title="AI · written Dec 6 · best guess">This is totally optional, and needs a domain on Cloudflare, so skip it unless you want a head that works at a friend's place (or you are running the server on WSL2, which doesn't pass the announcement through).</span>

<span class="au au-ben" title="Human · written Dec 6">Rather than write out all the instructions here, I would recommend connecting to your favourite coding buddy agent, and just pointing them at the egg-town-animatronics repo, and Cloudflare Tunnel.</span>
### <span class="au au-ben" title="Human · written Dec 6">Customizations</span>

<span class="au au-both" title="Both · 61% AI · written Dec 7 · best guess">There's a LOT of stuff in this project, and all of it is meant to be pulled apart.</span> <span class="au au-ai" title="AI · written Dec 7">Here's where I'd start with each piece:</span>

1. <span class="au au-ben" title="Human · written Dec 6">**DIY Voice Assistant**: This basically re-builds Alexa, but with generative models as the orchestrator.</span> <span class="au au-ben" title="Human · written Dec 6">If you wanted a personal assistant, just don't build the robot stuff!</span> <span class="au au-ben" title="Human · written Dec 6">Even the stage at http://localhost:8080/stage lets you talk to a character through your computer's mic and speaker.</span> <span class="au au-ben" title="Human · written Dec 6">Add some MCPs, and you could be controlling your timers/alarms/calendars and beyond.</span>
2. <span class="au au-both" title="Both · 80% AI · written Dec 7 · best guess">**Orchestration Backend**: Keep the hardware, and write your own backend.</span> <span class="au au-ai" title="AI · written Dec 6 · best guess">The `server/starter` folder is the place to begin: fill in three classes in `my_pipeline.py` (speech-to-text, the brain, and text-to-speech) and it handles talking to the heads for you.</span> <span class="au au-ai" title="AI · written Dec 6 · best guess">The full protocol is in `docs/server-spec.md` if you'd rather start from scratch.</span> <span class="au au-both" title="Both · 19% AI · written Dec 6 · best guess">There are an infinite number of ways to drive a connected animatronic device, so this could enable some interesting new behaviours.</span>
3. <span class="au au-ben" title="Human · written Dec 6">**Animatronics Baseline**: I was trying to make the simplest possible animated thing.</span> <span class="au au-ben" title="Human · written Dec 6">Instead of blinking for example, you could be changing the sky of a panorama.</span> <span class="au au-ben" title="Human · written Dec 6">The jaw motion could be adapted to move waves back and forth for a puppet show.</span> <span class="au au-ben" title="Human · written Dec 6">The basic building blocks of coordinated servo motion are there, and the world is your oyster.</span>

<span class="au au-both" title="Both · 45% AI · written Dec 6 · best guess">If you do something really cool, feature branches are very welcome!</span>
## <span class="au au-ben" title="Human · written Dec 7">More Demos</span>

### <span class="au au-ben" title="Human · written Dec 6">Multiple Heads, Multiple Robot Mechanisms</span>

<span class="au au-ben" title="Human · written Dec 6">A great part of this project is that many robots can interact with each other.</span> <span class="au au-ben" title="Human · written Dec 6">This was a north star for me, and I was very happy when it came true.</span>

<span class="au au-ben" title="Human · written Dec 6">Another cool part is that when the firmware connects to the server, it also advertises what movements are available.</span> <span class="au au-ben" title="Human · written Dec 6">So you don't need to use the flappy jaw and eye roll, you can make custom animatronics like the pumpkin picture below, where the eyes are two LED grids instead.</span>

<span class="au au-ben" title="Human · written Dec 6">The firmware advertises what can be done with the eyes, and the server decides when to fire those signals.</span>

<a href="an-animatronic-hello-world/halloween-pumpkin.jpg"><img src="an-animatronic-hello-world/halloween-pumpkin.jpg" width="450" alt="halloween pumpkin"></a>

<span class="au au-ben" title="Human · written Dec 6">So here is a demo of many things at once....</span> <span class="au au-ben" title="Human · written Dec 6">Two characters on the web page "stage", my personal 3d printed head, and the pumpkin.</span> <span class="au au-ben" title="Human · written Dec 6">These all work together in "hive mind" mode reciting The Raven as a group.</span> <span class="au au-ben" title="Human · written Dec 6">Make sure to catch the closing lines, where they all speak together.</span>

<video controls preload="metadata" width="640" src="an-animatronic-hello-world/halloween-raven.mp4"><a href="an-animatronic-hello-world/halloween-raven.mp4">Play the video</a></video>

### <span class="au au-ai" title="AI · written Dec 6">Comedy Bang Bang</span>

<span class="au au-ben" title="Human · written Dec 6">I'm a huge Comedy Bang Bang fan, so when thinking about who the best people to chat with would be, I thought of Scott Aukerman and Paul F Tompkins.</span> <span class="au au-ben" title="Human · written Dec 6">In this demo, I fashion myself as one of those "walked in off the street" guests.</span> <span class="au au-ben" title="Human · written Dec 6">I added an "interview mode" in my server as well, to pre-load some dialogue and make a presentation you watch rather than live interaction.</span>

<video controls preload="metadata" width="640" src="an-animatronic-hello-world/cbb-demo.mp4"><a href="an-animatronic-hello-world/cbb-demo.mp4">Play the video</a></video>

### <span class="au au-ben" title="Human · written Dec 6">Closing Statements</span>

<span class="au au-ben" title="Human · written Dec 7">Wow, what a big and long project this has been!</span> <span class="au au-ben" title="Human · written Dec 7">At the same time, it's completely pointless, and not especially challenging at any single stage.</span> <span class="au au-ben" title="Human · written Dec 7">If anything, I think of it as a testament to not giving up on a project, even when you probably should have.</span> <span class="au au-ben" title="Human · written Dec 7">It is unabashedly for its own sake.</span>

<span class="au au-ben" title="Human · written Dec 6">As always, I hope you enjoyed this project, learned something, and got a few ideas of your own!</span> <span class="au au-both" title="Both · 10% AI · written Dec 7">If you do build something, I'd love to see it.</span> <span class="au au-both" title="Both · 94% AI · written Dec 7">Share it on the [Egg Town Animatronics GitHub](https://github.com/benrules2/Egg-Town-Animatronics) as a fork, an issue or a pull request.</span>
