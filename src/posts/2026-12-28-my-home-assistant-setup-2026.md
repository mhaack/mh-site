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
date: 2026-12-28
permalink: jama-villa-2026/
---
Another year has passed and 2026 is coming to an end, so it's time for the yearly review of our Home Assistant setup. A lot has happened since my [2025 update](/jama-villa-2025/), and this time I'd like to start with the cats.

For this year's post, I would like to start with a small automation that I built which actually runs pretty often during the summer — almost every night, in fact.
I taught our lawn sprinkler to recognise cats. Before you close this tab: I like cats — we have some ourselves. But the neighbours have cats, too. On some nights, three or four of them would be in our garden, looking into every corner as if they were about to buy the house. Now, when the camera detects them, Home Assistant activates the sprinkler for two minutes and the viewing is over. No cats were harmed. Some of them were probably a little offended. 😉
While this automation was more of a side project, I just wanted to highlight how useful stuff you can build with Home Assistant, and the creative automations you can build — things you might never have thought of.

I also started introducing Matter into our home, as announced last year. A 3D printer has moved into my office and has been on heavy rotation ever since, and we now have two robot vacuums.

## Architecture

As in previous years, here is the updated architecture diagram:

![Home Assistant Architecture Diagram 2026](/assets/images/jama-villa-2026.png)

The major change is the Matter network, which uses both Wi-Fi and Thread. The new devices mentioned above have also been added.

## The Foundation

The [Odroid N2](https://www.hardkernel.com/shop/odroid-n2-with-4gbyte-ram/) is still the backbone of our system. Even after six years, I still have no real reason to upgrade. It runs silently and stably without needing any attention.

The core technologies powering our smart home:

| Device / Solution | Usage |
| --- | --- |
| [ZHA using SonOff ZigBee 3.0 USB dongle](https://sonoff.tech/product/gateway-and-sensors/sonoff-zigbee-3-0-usb-dongle-plus-p/) | Still the main ZigBee hub with over 40 devices connected via ZHA. |
| [Matter](https://www.home-assistant.io/integrations/matter/) & [Thread](https://www.home-assistant.io/integrations/thread/) using a SONOFF Dongle Lite MG21 | New: 9 Matter devices so far, 8 of them connected via Thread. |
| [Ubiquiti UniFi](https://unifi-network.ui.com/) | Our home network, wired and wireless. One access point had to be replaced. |
| [Homematic CCU3](https://www.eq-3.com/start.html) | Still in place for some remaining sensors and switches. |
| [Reolink](https://reolink.com/) | Our camera system, with one more camera than last year. |
| [Tasmota](https://tasmota.github.io/docs/) & [Shelly](https://www.shelly.com/) | A variety of switches and sockets. |
| [Bambu Lab P2S](https://bambulab.com/) | New: 3D printer in the house. |
| [Roborock](https://www.home-assistant.io/integrations/roborock/) | New: two Saros 10R robot vacuums, one per floor. |
| [Keba P30](https://www.keba.com/en/emobility/products/product-overview/keba-wallbox) | Our EV charging station, controlled by [evcc](/evcc-setup-guide/). |
| [SolarEdge Inverter](https://www.home-assistant.io/integrations/solaredge_modbus/) | Same inverter, new integration. More on that below. |

## Network

There was one unplanned change to our Ubiquiti UniFi setup: one of our three UniFi U6 Lite access points died this year. I replaced it with a new U7 Pro at the end of November, which now covers the upper floor and brings WiFi 7 into the house. The other two U6 Lite are still in use.

I'm still happy with UniFi. Sometimes a device just gives up.

## Matter and Thread

Last year, I wrote that there hadn't been a compelling reason to introduce Matter to our smart home because ZigBee is so stable and reliable. ZigBee still is. However, I wanted to try Matter anyway.

I started in January with a SONOFF air quality monitor for my office. It uses Matter over Wi-Fi, so a Thread network wasn't necessary for this one. 

In February, I added Thread after doing some research. For this, I used a second USB stick and a SONOFF Dongle Lite MG21 together with the [OpenThread Border Router](https://www.home-assistant.io/integrations/otbr/) app (HA add-ons are now called apps). The ZigBee network remains on the old stick, meaning I didn't have to adjust any of the 40+ existing devices. The Apple TV in our living room acts as a border router on the same Thread network. The primary purpose for which we have it is for watching TV, but it's nice to have an extra Thread router as well.

In total I have 9 Matter devices now, and 7 of them are from IKEA:

| Device | Brand | Count | Connection |
| --- | --- | --- | --- |
| GRILLPLATS smart plug | IKEA | 4 | Thread |
| ALPSTUGA air quality monitor | IKEA | 1 | Thread |
| TIMMERFLOTTE temperature and humidity sensor | IKEA | 1 | Thread |
| BILRESA remote with two buttons | IKEA | 1 | Thread |
| LED Bulb T2 (GU10) | Aqara | 1 | Thread |
| Air quality monitor | SONOFF | 1 | WiFi |

Overall, I'm pretty happy with Matter. An increasing number of devices are entering the market, so I think this trend will continue. I especially like the IKEA devices. In my opinion, IKEA is currently one of the leading vendors, simply because they have such a wide range of Matter devices. It looks like they are keeping them updated too, as they are constantly shipping new firmware.

However, I have no plans to give up ZigBee completely yet. The [Aqara light bulb](https://www.aqara.com/en/product/led-bulb-t2/) is a good example of this, as I have the same bulb in the garden with both protocols: one connected via Matter and two via ZigBee. ZigBee offers a few more options here, such as configuring a dimming curve or customised light effects. However, Matter is still a bit behind Zigbee in terms of capabilities. Not by much, but still.

For basic things like a temperature sensor it doesn't matter at all. It measures temperature and maybe humidity, and that works the same with both. For more complex things like fancy light control, ZigBee might still have a small advantage.

## 3D Printer

A new [Bambu Lab P2S](https://bambulab.com/) 3D printer moved in August, and it already has 490 hours of printing time on the clock.

As 3D printing is new to me, I tried making a variety of things. Like everyone else getting started, I printed gifts, small figures for board games, tools and gimmicks. I've also printed a Benchy, but only with PLA and PETG so far, and no fancy materials.

The biggest project was a [dice tower](https://makerworld.com/en/models/2231739-fantasy-tree-dice-tower) for friends with 17 hours of printing time. It's a really cool model, extra for this I got some Wood PLA. For Halloween I printed 100 small pumpkins, which had to be found in a kind of hide-and-seek bingo. And for Christmas there were lampshades for the small Herrnhut stars ([model 1](https://makerworld.com/en/models/2427828-spiral-lampshade-suitable-for-herrnhuter-a1#profileId-2663031), [model 2](https://makerworld.com/en/models/2440613-lampshade-for-herrnhuter-a1-a1e#profileId-2678194)). They seem to be very popular this year! Some friends bought them as Christmas gifts for €39, so I've already saved a lot of money. The printer is paying for itself! Sorry, I had to mention that.

The [Bambu Lab integration](https://github.com/greghesp/ha-bambulab) for Home Assistant is a custom component. It provides the print status, current layer, remaining time and the camera image, and it knows which filament is loaded in the AMS. I also can get some Makerworld stats as well.

I later added the [Bambu Filaments](https://github.com/Timmes123/ha-bambu-filaments) integration, another custom component. This retrieves the filament library from the Bambu cloud and creates a device for each spool, including the remaining weight.

This information is used to build a filament inventory dashboard. According to Home Assistant, I currently have 26 spools containing just over 20 kg of filament. That should be enough for a while.

The printer also got its own dashboards. The first view shows the printer itself with the AMS and the spools in it. The camera and the current print job only show up when the printer is on.

![3D printer dashboard in Home Assistant](/assets/images/ha-dashboard-3d-printer-2026.png)

The 3D printer is connected to one of the IKEA Matter plugs and can be switched on and off with the remote control. Of course, there is an HA automation checking if the printer is currently working; the printer only switches off if there is no print running. Otherwise, one wrong click would be enough to ruin a print job that had taken several hours.

## Robot Vacuums

We now have two Roborock Saros 10R. The first one arrived in December 2025, shortly after my post last year, and was placed downstairs. It's a great device, but of course it can't go upstairs. Since we like things to be comfortable and want all floors to be cleaned, we needed a second one. We had good experiences with the first, so when there was a good deal in June, we bought the same model again. In Home Assistant, we just call them both "Robbie" as we like to name most of our appliances.

Both are in heavy use, mostly because of the cat hair. The one on the ground floor is on duty practically every day. In his first year, he has done around 420 cleaning runs and covered about 7,700 m². Robbie oben has done 57 runs so far.

The [Roborock integration](https://www.home-assistant.io/integrations/roborock/) is part of Home Assistant. Besides the status and the maps, it also provides the routines from the Roborock app as buttons. For example, we have one for cleaning up after meals.

I'm aware that two of them are pure luxury, and that we are in a privileged position to be able to afford them. However, I can definitely recommend them.

## Cameras

We added one more [Reolink](/reolink-cameras-in-home-assistant/) camera this year, a CX410W on the terrace. I'm still very happy with the image quality, the software and the Home Assistant integration.

Another reason why I would buy Reolink again is the customer support. When the camera at our pool broke, I sent it to Reolink for repair and they sent me a replacement. It worked really well.

Then there's the issue of the cats mentioned in the intro. The Reolink cameras can distinguish between animals, people and cars, and Home Assistant receives this information. The automation is simple: if one of the garden cameras detects an animal at night, the lawn sprinkler runs for two minutes. This works well for the occasional raccoon too. Small animals simply don't expect water to appear out of nowhere.

## Energy and Photovoltaic

The solar system is the same, but I moved from the SolarEdge cloud integration to the new [SolarEdge Modbus integration](https://www.home-assistant.io/integrations/solaredge_modbus/), which was introduced in Home Assistant 2026.10. It reads the data directly from the inverter via the local network.

We still have a normal electricity tariff with a fixed price. With the smart meter (or iMSys aka *intelligentes Messsystem*, as we call it in Germany) I could switch to a dynamic one, but I'm not sure yet if it makes sense for us.

## Building with Claude

One thing that has changed a lot this year is how I work with Home Assistant itself.

The reason for this is [HA-MCP](https://github.com/homeassistant-ai/ha-mcp), an MCP server that gives Claude access to Home Assistant. Not only can Claude read the devices and configuration, it can also create and modify things.

This has changed my workflow and the way I work with Home Assistant considerably. I now build most of my automations and dashboards this way. Almost all of the automations I have built this year have used Claude. The 3D printer dashboards mentioned earlier were all built by Claude as well. It also helped me clean up the entity naming mess with unified entity naming and detect bugs in broken automations. It also helped me collect the changes for this post.

## Home Assistant

Some smaller changes and additions:

* Built the [Zettelbox 2.0](/zettelbox-2/), a notepad box with an ESP32 driven e-ink display
* Replaced the old switch for the pond waterfall with a Shelly 2PM, connected via ZigBee
* Added [Claude Usage](https://github.com/trickv/hass-claude-usage), a custom component to keep an eye on my Claude limits
* HACS became the [Marketplace](https://www.home-assistant.io/blog/2026/11/04/release-202611/) with Home Assistant 2026.11

### Looking Ahead to 2027

For 2027 I want to clean up our sensors a bit. Some of the older ZigBee sensors might be replaced with new ones, and a few of the old Homematic devices will have to go. The first one is the pool sensor. The replacement is already here, a SONOFF SNZB-02LD, which is a ZigBee thermometer with an external probe.

I am planning to write some new posts about Zigbee sensors with displays and the Matter sensors that I already have at home for early next year.

Happy home automation!

*This post is part of my yearly Home Assistant series. Previous years: [2025](/jama-villa-2025/) · [2024](/jama-villa-2024/) · [2020](/jama-villa/)*
