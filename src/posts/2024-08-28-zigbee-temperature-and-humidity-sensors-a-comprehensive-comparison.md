---
title: 'ZigBee Temperature and Humidity Sensors: A Comparison (2026 Update)'
category: project
tags:
 - home-assistant
 - home-automation
 - smarthome
images:
 feature: /assets/images/zigbee-smarthome-hero.jpeg
description: I run more than 10 ZigBee temperature and humidity sensors around
 the house, from the attic to the fridge and the pool. This comparison of small
 sensors without a display, updated for 2026, covers SONOFF, Aqara, NOUS and
 OWON, plus what I learned after two more years with Home Assistant.
seo:
  description: "ZigBee temperature sensors without display compared (2026 update): SONOFF SNZB-02P, SNZB-02B, SNZB-02M, Aqara T1, NOUS E5 and more. Accuracy, battery life and Home Assistant setup."
date: 2024-08-28
modified: 2026-12-20
permalink: zigbee-temperature-sensors/
---

*Updated December 2026*: Added two new SONOFF sensors without a display, the SNZB-02B and SNZB-02M, a new desk test and my long-term results after two years.

Temperature and humidity sensors are probably the most boring devices in our smart home. And some of the most useful ones. Over the years I have added more than 10 in and around our house. Every room has one, the attic as well, and one even lives in the fridge. Of course there is a sensor outside in the garden and a second one measuring the pool water temperature.

![ZigBee temperature and humidity sensors](/assets/images/temperature-sensors.jpeg){class="small"}

ZigBee is a great fit for this. The sensors use very little power and run on a coin cell or two AAA batteries for years.

Back in 2024, most of our sensors were first-generation Aqara Temperature and Humidity sensors. For a long time they were very reliable. Then three of them started losing their connection again and again. The only thing that helped was re-pairing, which quickly became annoying. New batteries and a different spot didn't really fix it. That's why I started looking at alternatives back then and why I'm doing so again now.

In this post I compare the ZigBee temperature and humidity sensors I'd consider today. I stick to small, battery-powered sensors without a display. They disappear on a shelf or behind a plant and you only look at them in Home Assistant. If you want to read the temperature on the wall: sensors with a display get a follow-up post early next year. They are judged on accuracy, battery life, size, price and how well they work with Home Assistant.

## What Changed Since 2024

A short summary for everyone who read the first version:

- SONOFF went from budget option to the brand to beat. The SNZB-02P I tested in 2024 was named best overall in [SmartHomeScene's test of 12 best-selling ZigBee sensors](https://smarthomescene.com/reviews/best-selling-zigbee-temperature-sensors-tested/) (August 2026). The cheaper SNZB-02B with AAA batteries came in as the best AAA sensor. SONOFF also released the SNZB-02M, the successor of the SNZB-02P with an added pressure sensor.
- The original Aqara sensor is legacy. You can still buy the WSDCGQ11LM, but its reporting interval is fixed and it gets no firmware updates. If you want Aqara, buy the T1.

## Two Years Later: Long-Term Results

These days, the Aqara T1 is the sensor we use most in our Home Assistant setup. Since 2024, most of the unreliable first-generation Aqaras have been replaced by T1s. It's not the latest model anymore, but it's still reliable and does the job.

I also learned the hard way that battery quality is really important, especially for the first-generation Aqaras we're still using. I thought I'd already tried different batteries back in 2024. But if you use good quality coin cells, you'll find those old sensors are way more stable and drop out way less often. I don't think it's worth spending a few cents on batteries when you could be repairing sensors.

The two SONOFF SNZB-02P we have are running perfectly smoothly. No dropouts, no issues, and both are still on their original battery after more than two years.

The OWON found a permanent job. So, thanks to the external probe, it's now our main outdoor sensor. The sensor's inside the garden house, and the probe's outside. I installed it two years ago and it's still on its first battery and shows more than 70%.

## Overview of the Test Sensors

These are the five sensors from my original test in 2024:

1. **[SONOFF SNZB-02P](https://sonoff.tech/product/gateway-and-sensors/snzb-02p/)**: Small and cheap, and on paper the most accurate of the five. No display, just an LED and a button.
2. **[Aqara Temperature and Humidity Sensor](https://www.aqara.com/en/product/temperature-humidity-sensor/) (old version)**: The sensor that has been a community favourite for years. Tiny, accurate, but now legacy.
3. **[Aqara Temperature and Humidity Sensor T1](https://www.aqara.com/en/temperature-and-humidity-sensor-t1)**: The current Aqara version, with firmware updates and the same small size.
4. **[NOUS E5](https://nous.technology/product/smart-humidity-temperature-sensor-nous-e5-zigbee.html)**: A Tuya-based sensor from a brand that is easy to buy in Germany.
5. **[OWON THS-317-ET](https://www.domadoo.fr/en/devices/5998-owon-zigbee-connected-outdoor-temperature-sensor-with-probe.html?domid=14)**: A sensor with a remote probe on a cable, for places where the sensor itself can't go.

In December 2026 I ordered a batch of new sensors. Two of them have no display, so they fit this post and are part of this update:

6. **[SNZB-02B](https://sonoff.tech/en-us/products/sonoff-airguard-th-lite-zigbee-temperature-humidity-sensor-snzb-02b)**: The cheapest of the family, running on two AAA batteries.
7. **[SNZB-02M (AirGuard TH Pressure)](https://sonoff.tech/en-us/products/sonoff-airguard-th-pressure-zigbee-temperature-humidity-air-pressure-sensor-snzb-02m)**: The SNZB-02P with a pressure sensor added. Same size. Interesting for me because the pressure reading is one of the things I like about the Aqara sensors.

Like in 2024, I picked sensors that are easy to buy in Europe and should be easy to get elsewhere too. I still avoid generic Tuya TS0201 clones from direct import. Their specs are often unclear.

## Comparison of ZigBee Temperature and Humidity Sensors

### The original five from the 2024 test

| Feature                           | SONOFF SNZB-02P                   | Aqara<br>(Old Version)           | Aqara T1                        | NOUS E5              | OWON with Remote Probe                          |
| --------------------------------- | --------------------------------- | -------------------------------- | ------------------------------- | -------------------- | ----------------------------------------------- |
| **Model**                         | SNZB-02P                          | WSDCGQ11LM                       | WSDCGQ12LM / TH-S02D            | TS0201               | THS-317-ET                                      |
| **Display**                       | none                              | none                             | none                            | none                 | none                                            |
| **Temperature Range**             | -10°C ~ +60°C                     | -20°C ~ +50°C                    | -20°C ~ +50°C                   | -20°C ~ +60°C        | -40°C ~ +200°C                                  |
| **Temperature Accuracy**          | ±0.2°C                            | ±0.3°C                           | ±0.3°C                          | ±0.3°C               | ±0.5°C                                          |
| **Humidity Range**                | 5% – 95% RH                       | 0 – 100% RH                      | 0 – 100% RH                     | 0 – 100% RH          | n/a                                             |
| **Humidity Accuracy**             | ±2% RH                            | ±3% RH                           | ±3% RH                          | ±5% RH               | n/a                                             |
| **Atmospheric Pressure**          | n/a                               | 30 – 110 kPa (±0.12 kPa)         | 30 – 110 kPa (±0.12 kPa)        | n/a                  | n/a                                             |
| **Battery**                       | CR2477                            | CR2032                           | CR2032                          | CR2\*1               | 2x AAA                                          |
| **Battery Life**                  | Up to 4 years                     | Up to 2 years                    | Up to 2 years                   | Up to 5 years        | Up to 1.5 years                                 |
| **Size**                          | 45 x 45 x 17.7 mm                 | 36 x 36 x 9 mm                   | 36 x 36 x 9 mm                  | 40 x 40 x 23 mm      | 62 x 52 x 15 mm (sensor case)                   |
| **Special Features**              | Magnetic mount, adjustable interval, OTA | Very small, fixed interval | OTA updates                     | Long battery claim   | Remote probe, wide temperature range            |
| **Price (2024)**                  | $15-$20                           | $15-$20                          | $20                             | $15-$20              | $20                                             |
| **Price (2026)**                  | ~€11–13                 | ~€15                  | ~€22                     | ~€15–20   | ~€20                                 |
| **Status 2026**                   | Current, best overall pick        | Legacy, don't buy new            | Current                         | Current              | Current                                         |

### The new 2026 sensors

| Feature | SONOFF<br>SNZB-02B | SONOFF<br>SNZB-02M |
| --- | --- | --- |
| **Display** | none | none |
| **Temperature Range** | -20°C ~ +60°C | -20°C ~ +60°C |
| **Temperature Accuracy** | ±0.2°C | ±0.2°C |
| **Humidity Accuracy** | ±2% RH | ±2% RH |
| **Atmospheric Pressure** | n/a | yes (±0.1 hPa) |
| **Battery** | 2x AAA | CR2477 |
| **Battery Life** | Up to 2 years | Up to 2 years |
| **Size** | 66.3 x 27.8 x 20 mm | 45 x 45 x 17.6 mm |
| **Special Features** | Dew point and VPD, hanging string | Air pressure, dew point and VPD |
| **Price (2026)** | ~€10 | ~€16 |

## Comparison of Temperature & Humidity Readings

### 2024 desk test

To see how the sensors perform in real life, I put all five on my desk right next to each other for a week and recorded their readings.

![Compare temperature measurements](/assets/images/temp-compare-diagram.png 'Compare temperature measurements of the 5 sensors'){class="small"}

![Compare humidity measurements](/assets/images/humidity-compare-diagram.png 'Compare humidity sensors readings'){class="small"}

From the data of the last 24 hours:

- The **SONOFF SNZB-02P** stays close to the average and reacts faster to temperature changes than the Aqara sensors.
- The **Aqara (old version)** and the **Aqara T1** measure almost the same temperature. The humidity values of the old version are slightly higher than the T1 and the average.
- The **NOUS E5** seems to be calibrated very well. Its temperature and humidity readings are always right in the middle.
- The **OWON** reads slightly higher than the others and also reacts quickly to temperature changes.

A similar result was found in an independent test by SmartHomeScene in 2026: the SNZB-02P and the old Aqara were both accurate, but the SONOFF was the better all-rounder as its reporting interval can be changed.

### 2026 desk test

![2026 sensors side by side](/assets/images/temperature-sensors-2026.jpeg '2026 sensors side by side'){class="small"}

I did the test again for this update. I put all the new sensors on my desk, right next to each other, from 19 to 20 December 2026.

![Compare 2026 temperature measurements](/assets/images/temp-compare-diagram-2026.png 'Compare temperature measurements of the 2 new sensors'){class="small"}

![Compare 2026 humidity measurements](/assets/images/humidity-compare-diagram-2026.png 'Compare humidity measurements of the 2026 sensors'){class="small"}

My observations so far:

- The SNZB-02B and SNZB-02M read pretty much the same. They're just sat next to each other on my desk and they're pretty much the same. The SNZB-02B averaged 22.7 °C over the two days, and the SNZB-02M 22.5 °C, so just 0.2 °C apart. The 02M is about 2% higher at 33.1% compared to 31.1% for humidity, and that difference stays the same, so it's an offset, not noise.
- They also respond to changes at roughly the same speed. When the temperature changes, only a few minutes elapse between the two.
- The pressure reading on the SNZB-02M is pretty spot on compared to our Aqara sensors. That's good to

The form factor and mounting of the SNZB-02B are somewhat unusual. It comes with a hanging cord, which is something you don't see with many sensors.

## Integrating with Home Assistant

You can use the sensors with lots of ZigBee bridges and hubs, like Philips Hue, Amazon Echo and other ZigBee 3.0-compatible hubs. But most people use it with a smart home system like Home Assistant. Here's how you can integrate these sensors into Home Assistant using [Zigbee Home Automation](https://www.home-assistant.io/integrations/zha/) (ZHA), the native integration for ZigBee devices into HA. Our own ZHA network has grown to 46 devices by now, including the new test sensors.

I can confirm that all the tested sensors work with ZHA without any issue. The same goes for the two new sensors from the 2026 update: the SNZB-02B and SNZB-02M both run in our ZHA network, with the 02M having an extra pressure entity. I am certain that other Home Assistant ZigBee integrations like [ZigBee2MQTT](https://www.zigbee2mqtt.io/guide/usage/integrations/home_assistant.html) and [deCONZ](https://www.home-assistant.io/integrations/deconz/) will work just as well. Ensure the sensor works with the particular integration by checking the [ZigBee Device Compatibility Repository](https://zigbee.blakadder.com/index.html).

### Using ZHA (Zigbee Home Automation)

ZHA is built into Home Assistant, works with a variety of ZigBee coordinator radios and can be configured completely in the UI.

Here's a quick guide to get started:

1. **Hardware**: You need a ZigBee coordinator as the bridge between your devices and Home Assistant. We still run on the [SONOFF ZigBee 3.0 USB Dongle Plus](https://sonoff.tech/product/gateway-and-sensors/sonoff-zigbee-3-0-usb-dongle-plus-p/) and I'm pretty happy with it. Alternatives are the [Home Assistant Connect ZBT-2](https://www.home-assistant.io/blog/2025/11/19/home-assistant-connect-zbt-2) (the successor of the ZBT-1 I listed here in 2024) or the [ConBee III](https://phoscon.de/en/conbee3) USB stick.
2. **Set up ZHA**: Go to `Settings -> Devices & Services -> + Add Integration`, search for **Zigbee Home Automation** and follow the prompts to select your coordinator.
3. **Pair the sensors**: Put the sensor into pairing mode, usually by holding the button for a few seconds. It should show up in Home Assistant within a minute.
4. **Use the entities**: Each sensor creates entities for temperature, humidity, battery and (for Aqara and the SNZB-02M) pressure. Rename them, put them on a dashboard and use them in automations.

Tip: The SNZB-02P and the newer SONOFF models let you set a temperature and humidity offset in the device settings. That's handy if one sensor is always a bit off compared to the rest.

### Alternative Integration Options

**ZigBee2MQTT** supports a broader range of devices and gives you more configuration options. It bridges ZigBee devices to MQTT, so you also need an MQTT broker like Mosquitto, for example as a [Home Assistant add-on](https://github.com/home-assistant/addons/tree/master/mosquitto). New devices usually get support in ZigBee2MQTT first.

**deCONZ** is the other option. It only works with Dresden Elektronik radios like the [ConBee III](https://phoscon.de/en/conbee3) or [RaspBee II](https://phoscon.de/en/raspbee2). I used it with a ConBee II before I switched to ZHA and it worked very reliably. Today I'd only pick it if you already own one of those sticks.

## Other Options

A few more sensors that came up while researching this update:

- **[Shelly BLU H&T ZB](https://www.shelly.com/blogs/documentation/shelly-blu-h-t-zb)**: Shelly's first ZigBee sensor without display, which also speaks Bluetooth. At 37 x 37 x 10 mm it's Aqara-sized, but Shelly doesn't publish accuracy figures. I went with its display sibling instead, more on that in the follow-up post.
- **[Moes ZSS-S01-TH](https://www.zigbee2mqtt.io/devices/ZSS-S01-TH.html)**: Tiny and around €7. The runner-up in the SmartHomeScene test and the best of the cheap Tuya-based sensors. It runs on a CR2032, so don't expect much more than a year of battery life.

## Summary

There isn't one sensor that's best for every room in the house. But the choice got a lot easier since 2024, because SONOFF now has a fitting model for almost every spot at a fair price.

- **Best overall**: SONOFF SNZB-02P. It's accurate, small, adjustable, and can last up to four years on one battery. This is the one I'd go for in most rooms.
- **Best budget**: SThe SONOFF SNZB-02B is a pretty cheap option, you can pick one up for around €10. It's a bit bulkier because of the AAA batteries, but that should give it a really long battery life.
- **Outdoor with a probe**: The OWON THS-317-ET has been our go-to outdoor sensor for two years, and the battery is still going strong at over 70%. The SONOFF SNZB-02LD is a newer option with a display and probe. I'll say more about that in the next post.
- **With air pressure**: The SONOFF SNZB-02M is basically the SNZB-02P with a barometer. When I tested it, the pressure readings seemed to be in line with the Aqara sensors.
- **"I want Aqara"**: Go with the T1, not the old version. It's the sensor we use most at home, and it has been reliable for us.
- **Avoid**: Generic Tuya TS0201 clones with unclear specs.
- **You want a display**: Stay tuned, that's the follow-up post early next year.

Here's what we've got at the moment in our Home Assistant setup: three SONOFF SNZB-02P (one in the office, one in the bathroom and one in the attic), one Aqara T1 in the bedroom, three first-gen Aqaras that are still going strong, the NOUS E5 in the kitchen and the OWON in the garden house.

I'm keeping the two new ones on my desk for the time being. The SNZB-02M will replace the next old Aqara that gives up. The SNZB-02B doesn't have a place yet. Let's take a look.

Happy automating!

Hero image: AI generated.
