---
# Gallery. One group per project; add media by dropping files in
# public/gallery/<folder>/ and listing them here. .jpg/.png/.webp and .mp4 all work.
groups:
  - title: sun_bot
    slug: sun-bot
    media:
      - src: /gallery/sun-bot/demo.gif
        caption: A full day, sped up
      - src: /gallery/sun-bot/robot-plant.png
        caption: The robot and its plant, in Gazebo
      - src: /gallery/sun-bot/inside.png
        caption: Inside the warehouse — one of three windows
      - src: /gallery/sun-bot/warehouse.png
        caption: The warehouse from outside
      - src: /gallery/sun-bot/map.png
        caption: SLAM map, with the three windows marked
      - src: /gallery/sun-bot/sun-patches.png
        caption: Where the sun lands each hour, Jabalpur
      - src: /gallery/sun-bot/follow-east.png
        caption: Following the sun at the east window
      - src: /gallery/sun-bot/strategies.png
        caption: "Parked vs greedy vs learned: 50% of daylight in sun"
      - src: /gallery/sun-bot/day-plot.png
        caption: One day — states, clouds and panel current
  - title: Soft pneumatic finger
    slug: soft-finger
    media:
      - src: /gallery/soft-finger/bend-13kpa.png
        caption: "13 kPa, 149° — the 3D model on the project page, curled almost onto itself"
      - src: /gallery/soft-finger/bend-6kpa.png
        caption: "6 kPa, 69° — the strain-limiting layer is the grey strip on the inside of the curve"
      - src: /finger/step7b_sorosim_finger.png
        caption: The finger in SoRoSim, and two very different models agreeing
      - src: /finger/step4_pressure_dynamics.png
        caption: "Valve size vs speed: the 1.2 mm valve overshoots to 130°"
  - title: SCARA arm
    slug: scara-arm
    media:
      - src: /gallery/scara-arm/sim-run.mp4
        poster: /gallery/scara-arm/sim-run-poster.jpg
        caption: Sorting policy running in simulation
  - title: SO1 arm
    slug: so1-arm
    media:
      - src: /gallery/so1-arm/printed-parts.jpg
        caption: Printed parts, laid out before assembly
  - title: ESP drone
    slug: esp-drone
    media:
      - src: /gallery/esp-drone/bench-test.mp4
        poster: /gallery/esp-drone/bench-test-poster.jpg
        caption: Bench test
  - title: EEG mental health monitor
    slug: eeg-monitor
    media:
      - src: /gallery/eeg-monitor/demo.mp4
        poster: /gallery/eeg-monitor/demo-poster.jpg
        caption: Demo run
  - title: LCR automation
    slug: lcr-automation
    media:
      - src: /gallery/lcr-automation/rack.jpg
        caption: Instrument rack and wiring
      - src: /gallery/lcr-automation/chamber.jpg
        caption: Sample chamber and pump
      - src: /gallery/lcr-automation/sample-mount.jpg
        caption: Sample mount
      - src: /gallery/lcr-automation/controller.jpg
        caption: Temperature controller under test
      - src: /gallery/lcr-automation/wiring.jpg
        caption: "Wiring: Arduino, RTD amplifier, relay"
      - src: /gallery/lcr-automation/sweep-settings.jpg
        caption: PSM1735 sweep settings
      - src: /gallery/lcr-automation/data.jpg
        caption: Logged impedance data
      - src: /gallery/lcr-automation/run.mp4
        poster: /gallery/lcr-automation/run-poster.jpg
        caption: A sweep running
  - title: PID control furnace automation
    slug: furnace
    media:
      - src: /gallery/furnace/furnace.jpg
        caption: The furnace
      - src: /gallery/furnace/switch.jpg
        caption: Tapping into the heater switch
      - src: /gallery/furnace/run.mp4
        poster: /gallery/furnace/run-poster.jpg
        caption: Automated run
  - title: Potentiostat
    slug: potentiostat
    media:
      - src: /gallery/potentiostat/bench.jpg
        caption: Bench setup
      - src: /gallery/potentiostat/breadboard.jpg
        caption: Breadboard prototype
      - src: /gallery/potentiostat/notes.jpg
        caption: Circuit notes
      - src: /gallery/potentiostat/coater.jpg
        caption: Sputter coater internals
      - src: /gallery/potentiostat/run.mp4
        poster: /gallery/potentiostat/run-poster.jpg
        caption: Measurement run
  - title: PCB for light therapy
    slug: light-therapy-pcb
    media:
      - src: /gallery/light-therapy-pcb/layout.jpg
        caption: Board layout
      - src: /gallery/light-therapy-pcb/first-light.jpg
        caption: First light
      - src: /gallery/light-therapy-pcb/lamp.jpg
        caption: Lamp under test
  - title: Things I did in my pastime
    slug: pastime
    media:
      - src: /gallery/pastime/lathe.jpg
        caption: On the lathe
      - src: /gallery/pastime/clip-1.mp4
        poster: /gallery/pastime/clip-1-poster.jpg
        caption: A counter circuit, simulated
      - src: /gallery/pastime/clip-2.mp4
        poster: /gallery/pastime/clip-2-poster.jpg
        caption: Turned on the lathe
        cover: true # this one plays inside the gallery launcher
---
