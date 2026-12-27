---
title: "My Home Assistant Setup 2026: Matter, 3D Printing, and Robot Vacuums"
description: What changed in our Home Assistant powered smart home in 2026. The
  first Matter and Thread devices, a Bambu Lab 3D printer with its own dashboard,
  and two robot vacuums.
category: project
tags:
  - home-assistant
  - smarthome
  - matter
images:
  feature: /assets/images/ha-jama-villa-2026-hero.png
date: 2026-12-28 # TODO: publishing date
permalink: jama-villa-2026/
---
Another year has passed and 2026 is coming to an end, so it's time for the yearly review of our Home Assistant setup. A lot has happened since my [2025 update](/jama-villa-2025/), and I'd like to start with the cats.

This year I taught our lawn sprinkler to recognise cats. Before you close this tab: I like cats, we have some ourselves. But the neighbours have cats too, and on some nights three or four of them were in our garden, looking into every corner as if they were about to buy the house. Now the camera sees them, Home Assistant turns on the sprinkler for two minutes, and the viewing is over. No cats were harmed. Some of them were probably a bit offended 😉

That was one of the smaller projects. I also started with Matter, as announced last year, a 3D printer moved into my office and we now have two robot vacuums. This post outlines what has changed and which new devices we got.

## Architecture

As always, here's the updated architecture diagram:

![Home Assistant Architecture Diagram 2026](/assets/images/jama-villa-2026.png)

The Thread stick, the Matter devices, the 3D printer and the Roborock are new. The SolarEdge inverter was already there, but it's now connected locally via Modbus.

## The Foundation

The [Odroid N2](https://www.hardkernel.com/shop/odroid-n2-with-4gbyte-ram/) is still the backbone of our system. Six years in, and I still have no real reason to upgrade.

The core technologies powering our smart home:

| Device / Solution | Usage |
| --- | --- |
| [ZHA using SonOff ZigBee 3.0 USB dongle](https://sonoff.tech/product/gateway-and-sensors/sonoff-zigbee-3-0-usb-dongle-plus-p/) | Still the main ZigBee hub with over 40 devices connected via ZHA. |
| [Matter](https://www.home-assistant.io/integrations/matter/) & [Thread](https://www.home-assistant.io/integrations/thread/) using a SONOFF Dongle Lite MG21 | New: 9 Matter devices so far, 8 of them connected via Thread. |
| [Homematic CCU3](https://www.eq-3.com/start.html) | Still in place for some remaining sensors. |
| [Ubiquiti UniFi](https://unifi-network.ui.com/) | Our home network, wired and wireless. One access point had to be replaced. |
| [Reolink](https://reolink.com/) | Our camera system, with one more camera than last year. |
| [Tasmota](https://tasmota.github.io/docs/) & [Shelly](https://www.shelly.com/) | A variety of switches and sockets. |
| [Bambu Lab P2S](https://bambulab.com/) | New: 3D printer with an AMS 2 Pro. |
| [Roborock](https://www.home-assistant.io/integrations/roborock/) | New: two Saros 10R robot vacuums, one per floor. |
| [Keba P30](https://www.keba.com/en/emobility/products/product-overview/keba-wallbox) | Our EV charging station, controlled by [evcc](/evcc-setup-guide/). |
| [SolarEdge Inverter](https://www.home-assistant.io/integrations/solaredge_modbus/) | Same inverter, new integration. More on that below. |

## Network

There was one change in our Ubiquiti UniFi setup, and it wasn't planned. One of our three UniFi U6 Lite access points died this year. I replaced it with a new U7 Pro at the end of November, which now covers the upper floor and also brings WiFi 7 into the house. The other two U6 Lite are still in use, one downstairs and one for the garden.

I'm still happy with UniFi. Sometimes a device just gives up.

## Matter and Thread

Last year I wrote that there hadn't been a compelling reason to introduce Matter into our smart home, because ZigBee is so stable and reliable. ZigBee still is. I wanted to try Matter anyway.

It started in January with a SONOFF air quality monitor for my office. It uses Matter over WiFi, so no Thread network was needed for this one. For some reason it reports itself to Home Assistant as a "WiFi Smart Switch".

In February I added Thread. For this I use a second USB stick, a SONOFF Dongle Lite MG21, together with the [OpenThread Border Router](https://www.home-assistant.io/integrations/otbr/) app (add-ons are called apps now). The ZigBee network stays on the old stick, so I didn't have to touch any of the 40+ existing devices. The Apple TV in our living room is a border router in the same Thread network. We have it mainly for watching TV of course, but it's nice to have an extra Thread router.

In total we have 9 Matter devices now, and 7 of them are from IKEA:

| Device | Brand | Count | Connection |
| --- | --- | --- | --- |
| GRILLPLATS smart plug | IKEA | 4 | Thread |
| ALPSTUGA air quality monitor | IKEA | 1 | Thread |
| TIMMERFLOTTE temperature and humidity sensor | IKEA | 1 | Thread |
| BILRESA remote with two buttons | IKEA | 1 | Thread |
| LED Bulb T2 (GU10) | Aqara | 1 | Thread |
| Air quality monitor | SONOFF | 1 | WiFi |

For the most part I'm pretty happy with Matter. More and more devices are coming to the market, so I think this trend will continue. I especially like the IKEA devices. IMHO IKEA is one of the leading vendors here at the moment, simply because they have such a huge selection of Matter devices.

However, I don't see myself giving up ZigBee completely. The Aqara bulb is a good example, because we have the same bulb in the garden with both protocols: one via Matter and two via ZigBee. With ZigBee I get a few more options, and Matter is still a bit behind here. Not much, but still.

For basic things like a temperature sensor it doesn't matter at all (pun intended). It measures temperature and maybe humidity, and that works the same with both. For more complex things like fancy light control, ZigBee might still have a small advantage.

## 3D Printer

We've had a [Bambu Lab P2S](https://bambulab.com/) with an AMS 2 Pro since August, and it already has 490 hours on the clock.

Since 3D printing is new to us, we tried a bit of everything, so far only with PLA and PETG and no fancy materials. We printed gifts, small figures for board games, tools and gimmicks. The biggest project was a [dice tower](https://makerworld.com/en/models/2231739-fantasy-tree-dice-tower) for friends with 17 hours of printing time. It's a really cool model. For Halloween I printed 100 small pumpkins, which had to be found in a kind of hide-and-seek bingo. And for Christmas there were lampshades for the small Herrnhut stars ([model 1](https://makerworld.com/en/models/2427828-spiral-lampshade-suitable-for-herrnhuter-a1#profileId-2663031), [model 2](https://makerworld.com/en/models/2440613-lampshade-for-herrnhuter-a1-a1e#profileId-2678194)), they seem to be very popular this year.

I also took my first baby steps with my own models in Fusion 360. Really simple things, for example a cover for the hole in the ground where our pool ladder goes in. The ladder isn't used in winter, and now no dirt gets into the hole. I customised a few existing models as well, mostly together with Claude. Maybe that's a topic for its own post.

The [Bambu Lab integration](https://github.com/greghesp/ha-bambulab) is a custom component. It provides the print status, current layer, remaining time and the camera image, and it knows which filament is loaded in the AMS.

In November I added [Bambu Filaments](https://github.com/Timmes123/ha-bambu-filaments), another custom component. It gets the filament library from the Bambu cloud and creates a device for each spool, including the remaining weight. According to Home Assistant we currently have 26 spools with a bit more than 20 kg of filament. That should be enough for a while.

The printer also got its own dashboard. The first view shows the printer itself with the AMS and the spools in it. The camera and the current print job only show up when the printer is on. The second view is the filament library with a list of all spools below 250 g, so I know what to reorder. And since I have published two models on MakerWorld, there's a third view with downloads, likes and prints.

![3D printer dashboard in Home Assistant](/assets/images/ha-dashboard-3d-printer-2026.png)

The printer is connected to one of the IKEA plugs, and I can switch it on and off with the IKEA remote. Switching off only works if no print is running. Otherwise one wrong click would be enough to ruin a print of several hours.

## Robot Vacuums

We now have two Roborock Saros 10R. The first one arrived in December 2025, shortly after last year's post, and moved in downstairs. It's a great device, but of course it can't drive up the stairs. And since we like it comfortable and want all floors to be cleaned, we needed a second one. We had good experiences with the first, so when there was a good deal in June (Prime Day or something like that), we bought the same model again for the upper floor. In Home Assistant they are called "Robbie unten" and "Robbie oben" (Robbie downstairs and Robbie upstairs).

Both are in heavy rotation, mostly because of the cat hair. Robbie unten is on duty practically every day. He has done around 420 cleaning runs in his first year and covered about 7,700 m². Robbie oben is at 57 runs so far.

The [Roborock integration](https://www.home-assistant.io/integrations/roborock/) is part of Home Assistant. Besides the status and the maps, it also provides the routines from the Roborock app as buttons. For example, we have one for cleaning up after meals.

Two of them are pure luxury, I'm aware of that, and we are in a privileged position to be able to afford it. But I can definitely recommend them.

## Cameras

We added one more [Reolink](/reolink-cameras-in-home-assistant/) camera this year, a CX410W on the terrace. I'm still very happy with the image quality, the software and the Home Assistant integration.

The support is another reason. The camera at our pool was defective, so I sent it in and Reolink sent me a replacement. It worked super well.

And then there is the thing with the cats. The Reolink cameras can tell animals from people and cars, and Home Assistant gets that information. The automation is simple: if one of the garden cameras detects an animal at night, the lawn sprinkler runs for two minutes. It worked great, also for the occasional raccoon. Small animals simply don't expect water to show up out of nowhere. At the moment the automation is switched off, so the cats have the garden to themselves again.

## Energy

The solar system is the same, but I moved from the SolarEdge cloud integration to the new [SolarEdge Modbus integration](https://www.home-assistant.io/integrations/solaredge_modbus/), which was introduced in Home Assistant 2026.10. It reads the data directly from the inverter via the local network.

We still have a normal electricity tariff with a fixed price. With the smart meter (or *intelligentes Messsystem*, as we call it in Germany) I could switch to a dynamic one, but I'm not sure yet if it makes sense for us. More about that in a separate solar post.

## Home Assistant

Some smaller changes and additions:

* Built the [Zettelbox 2.0](/zettelbox-2/), a notepad box with an e-ink display
* Replaced the old switch for the waterfall and the bubbler in our pond with a Shelly 2PM, connected via ZigBee
* Added [Claude Usage](https://github.com/trickv/hass-claude-usage), a custom component to keep an eye on my Claude limits
* Added [HA-MCP](https://github.com/homeassistant-ai/ha-mcp), which gives Claude access to Home Assistant. It also helped me to collect the changes for this post
* HACS became the [Marketplace](https://www.home-assistant.io/blog/2026/11/04/release-202611/) with Home Assistant 2026.11

## Summary & Outlook

Last year was more evolutionary than revolutionary. This year brought more new hardware into the house, while the base with the Odroid and ZigBee stayed the same.

### Looking Ahead to 2027

For 2027 I want to clean up our sensors a bit. Some of the older ZigBee sensors might be replaced with new ones, and a few of the old Homematic devices will have to go. The first one is the pool sensor. The replacement is already here, a SONOFF SNZB-02LD, which is a ZigBee thermometer with an external probe.

A post about Matter temperature sensors is planned for early next year. And I still have to figure out if a dynamic electricity tariff makes sense for us.

Happy home automation!

*This post is part of my yearly Home Assistant series. Previous years: [2025](/jama-villa-2025/) · [2024](/jama-villa-2024/) · [2020](/jama-villa/)*
