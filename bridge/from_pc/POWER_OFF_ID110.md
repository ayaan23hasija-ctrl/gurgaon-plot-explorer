# ID 110 step 0 - why the PC went off (read-only, nothing changed)
Written 2026-12-11 13:07 IST. Window: 9 Dec 17:00 - 11 Dec 12:20.

## Summary
| Off at | Event 1074 process | On behalf of | Type / reason | What happened just before |
|---|---|---|---|---|
| 9 Dec 19:05:09 | C:\Windows\system32\winlogon.exe | NT AUTHORITY\SYSTEM | power off, 0x500ff (no title) | 19:05:00 Valorant anti-cheat driver 'vgk' unloaded |
| 9 Dec 22:27:57 | C:\Windows\servicing\TrustedInstaller.exe | SYSTEM | restart, 0x80020003 OS Upgrade (Planned) | = Windows Update (KB5135566 installed 22:32) |
| 10 Dec 04:11:59 | winlogon.exe | SYSTEM | power off, 0x500ff | 04:11:25 'vgk' unloaded |
| 10 Dec 23:03:47 | StartMenuExperienceHost.exe | DESKTOP-2B2EF53\ayaan | restart, 0x0 Other (Unplanned) | user picked Restart in the Start menu |
| 11 Dec 03:09:16 | winlogon.exe | SYSTEM | power off, 0x500ff | 02:38:15 'vgk' unloaded |

- No event 41 / 6008 (no crash, no power cut). Every off is a clean, requested shutdown (Kernel-Power 109 "Kernel API").
- The 3 overnight power-offs (9 Dec 19:05, 10 Dec 04:12, 11 Dec 03:09) are NOT Windows Update: WU restarts show TrustedInstaller/MoUsoCoreWorker
  (as on 9 Dec 22:27). winlogon.exe on behalf of SYSTEM with 0x500ff is what Windows logs when the PC's physical POWER BUTTON is pressed
  (power button action = Shut down) or Shut down is picked on the sign-in/lock screen (shutdownwithoutlogon = 1 on this PC).
- Each one came right after a Valorant session ended (vgk unloaded 9 s, 34 s and 31 min before). So someone finishes playing and presses the
  power button / lock-screen shut down. The 10 Dec 04:12 off is the "10 Dec ~03:40" off in the brief (it was 04:12 local time).
- Sleep: "Sleep after" = 0 (never) on AC, hibernate off, so sleep is not the cause. WU active hours: 10:00-04:00 (WU may restart 04:00-10:00).

## powercfg /a
```
The following sleep states are available on this system:
    Standby (S3)

The following sleep states are not available on this system:
    Standby (S1)
	The system firmware does not support this standby state.

    Standby (S2)
	The system firmware does not support this standby state.

    Hibernate
	Hibernation has not been enabled.

    Standby (S0 Low Power Idle)
	The system firmware does not support this standby state.

    Hybrid Sleep
	Hibernation is not available.

    Fast Startup
	Hibernation is not available.

```
## powercfg /query SCHEME_CURRENT SUB_SLEEP
```
Power Scheme GUID: a344c152-e8d1-47fd-8e96-94d0ae0956d7  (Sapphire)
  Subgroup GUID: 238c9fa8-0aad-41ed-83f4-97be242c8f20  (Sleep)
    GUID Alias: SUB_SLEEP
    Power Setting GUID: 29f6c1db-86da-48c5-9fdb-f2b67b1f44da  (Sleep after)
      GUID Alias: STANDBYIDLE
      Minimum Possible Setting: 0x00000000
      Maximum Possible Setting: 0xffffffff
      Possible Settings increment: 0x00000001
      Possible Settings units: Seconds
    Current AC Power Setting Index: 0x00000000
    Current DC Power Setting Index: 0x00000000

    Power Setting GUID: 94ac6d29-73ce-41a6-809f-6363ba21b47e  (Allow hybrid sleep)
      GUID Alias: HYBRIDSLEEP
      Possible Setting Index: 000
      Possible Setting Friendly Name: Off
      Possible Setting Index: 001
      Possible Setting Friendly Name: On
    Current AC Power Setting Index: 0x00000000
    Current DC Power Setting Index: 0x00000001

    Power Setting GUID: 9d7815a6-7ee4-497e-8888-515a05f02364  (Hibernate after)
      GUID Alias: HIBERNATEIDLE
      Minimum Possible Setting: 0x00000000
      Maximum Possible Setting: 0xffffffff
      Possible Settings increment: 0x00000001
      Possible Settings units: Seconds
    Current AC Power Setting Index: 0x00000000
    Current DC Power Setting Index: 0x00000000

    Power Setting GUID: bd3b718a-0680-4d9d-8ab2-e1d2b4ac806d  (Allow wake timers)
      GUID Alias: RTCWAKE
      Possible Setting Index: 000
      Possible Setting Friendly Name: Disable
      Possible Setting Index: 001
      Possible Setting Friendly Name: Enable
      Possible Setting Index: 002
      Possible Setting Friendly Name: Important Wake Timers Only
    Current AC Power Setting Index: 0x00000000
    Current DC Power Setting Index: 0x00000001

```
## Windows Update active hours (HKLM\SOFTWARE\Microsoft\WindowsUpdate\UX\Settings)
ActiveHoursStart = 10, ActiveHoursEnd = 4. No WindowsUpdate\AU policy keys.

## System events 1074/6006/6008/41/1/42/107/6005 (full text)
```
2026-12-09 18:39:07 | 1 | Microsoft-Windows-Kernel-General | The system time has changed to ‎2026‎-‎12‎-‎09T13:09:07.157142000Z from ‎2026‎-‎12‎-‎09T13:09:01.937308700Z. Time Delta: 5219 ms Change Reason: An application or system component changed the time. Process: '\Device\HarddiskVolume6\Windows\System32\svchost.exe' (PID 16808). RTC time: ‎2026‎-‎12‎-‎09T18:39:07.157142000Z Current time zone bias: -330 RTC time is in UTC: false System time was based on RTC time: false
2026-12-09 18:39:07 | 1 | Microsoft-Windows-Kernel-General | The system time has changed to ‎2026‎-‎12‎-‎09T13:09:07.185315600Z from ‎2026‎-‎12‎-‎09T13:09:07.184941000Z. Time Delta: 0 ms Change Reason: An application or system component changed the time. Process: '\Device\HarddiskVolume6\Windows\System32\svchost.exe' (PID 16808). RTC time: ‎2026‎-‎12‎-‎09T18:39:07.185315600Z Current time zone bias: -330 RTC time is in UTC: false System time was based on RTC time: false
2026-12-09 18:39:07 | 1 | Microsoft-Windows-Kernel-General | The system time has changed to ‎2026‎-‎12‎-‎09T13:09:07.185990900Z from ‎2026‎-‎12‎-‎09T13:09:07.185932100Z. Time Delta: 0 ms Change Reason: An application or system component changed the time. Process: '\Device\HarddiskVolume6\Windows\System32\svchost.exe' (PID 16808). RTC time: ‎2026‎-‎12‎-‎09T18:39:07.185990900Z Current time zone bias: -330 RTC time is in UTC: false System time was based on RTC time: false
2026-12-09 19:05:09 | 1074 | User32 | The process C:\Windows\system32\winlogon.exe (DESKTOP-2B2EF53) has initiated the power off of computer DESKTOP-2B2EF53 on behalf of user NT AUTHORITY\SYSTEM for the following reason: No title for this reason could be found Reason Code: 0x500ff Shutdown Type: power off Comment: 
2026-12-09 19:11:07 | 6006 | EventLog | The Event log service was stopped.
2026-12-09 22:25:41 | 6005 | EventLog | The Event log service was started.
2026-12-09 22:27:57 | 1074 | User32 | The process C:\Windows\servicing\TrustedInstaller.exe (DESKTOP-2B2EF53) has initiated the restart of computer DESKTOP-2B2EF53 on behalf of user NT AUTHORITY\SYSTEM for the following reason: Operating System: Upgrade (Planned) Reason Code: 0x80020003 Shutdown Type: restart Comment: 
2026-12-09 22:28:14 | 6006 | EventLog | The Event log service was stopped.
2026-12-09 22:30:01 | 6005 | EventLog | The Event log service was started.
2026-12-10 04:11:59 | 1074 | User32 | The process C:\Windows\system32\winlogon.exe (DESKTOP-2B2EF53) has initiated the power off of computer DESKTOP-2B2EF53 on behalf of user NT AUTHORITY\SYSTEM for the following reason: No title for this reason could be found Reason Code: 0x500ff Shutdown Type: power off Comment: 
2026-12-10 04:12:00 | 6006 | EventLog | The Event log service was stopped.
2026-12-10 10:45:15 | 6005 | EventLog | The Event log service was started.
2026-12-10 23:03:47 | 1074 | User32 | The process C:\Windows\SystemApps\Microsoft.Windows.StartMenuExperienceHost_cw5n1h2txyewy\StartMenuExperienceHost.exe (DESKTOP-2B2EF53) has initiated the restart of computer DESKTOP-2B2EF53 on behalf of user DESKTOP-2B2EF53\ayaan for the following reason: Other (Unplanned) Reason Code: 0x0 Shutdown Type: restart Comment: 
2026-12-10 23:03:59 | 6006 | EventLog | The Event log service was stopped.
2026-12-10 23:06:23 | 6005 | EventLog | The Event log service was started.
2026-12-11 03:09:16 | 1074 | User32 | The process C:\Windows\system32\winlogon.exe (DESKTOP-2B2EF53) has initiated the power off of computer DESKTOP-2B2EF53 on behalf of user NT AUTHORITY\SYSTEM for the following reason: No title for this reason could be found Reason Code: 0x500ff Shutdown Type: power off Comment: 
2026-12-11 03:09:21 | 6006 | EventLog | The Event log service was stopped.
2026-12-11 12:17:34 | 6005 | EventLog | The Event log service was started.
```
## WindowsUpdateClient 19/20/43/44
```
2026-12-09 22:32:51 | 19 | Installation Successful: Windows successfully installed the following update: 2026-12 Security Update (KB5135566) (26300.10248)
2026-12-09 22:40:50 | 44 | Windows Update started downloading an update.
2026-12-09 22:40:50 | 43 | Installation Started: Windows has started installing the following update: Security Intelligence Update for Microsoft Defender Antivirus - KB2267602 (Version 1.465.19.0) - Current Channel (Broad)
2026-12-09 22:41:00 | 19 | Installation Successful: Windows successfully installed the following update: Security Intelligence Update for Microsoft Defender Antivirus - KB2267602 (Version 1.465.19.0) - Current Channel (Broad)
2026-12-10 10:56:37 | 44 | Windows Update started downloading an update.
2026-12-10 10:56:40 | 43 | Installation Started: Windows has started installing the following update: Security Intelligence Update for Microsoft Defender Antivirus - KB2267602 (Version 1.465.28.0) - Current Channel (Broad)
2026-12-10 10:57:20 | 19 | Installation Successful: Windows successfully installed the following update: Security Intelligence Update for Microsoft Defender Antivirus - KB2267602 (Version 1.465.28.0) - Current Channel (Broad)
2026-12-10 23:20:13 | 44 | Windows Update started downloading an update.
2026-12-10 23:20:13 | 43 | Installation Started: Windows has started installing the following update: Security Intelligence Update for Microsoft Defender Antivirus - KB2267602 (Version 1.465.34.0) - Current Channel (Broad)
2026-12-10 23:20:42 | 19 | Installation Successful: Windows successfully installed the following update: Security Intelligence Update for Microsoft Defender Antivirus - KB2267602 (Version 1.465.34.0) - Current Channel (Broad)
```

Fix for Vivaan: the PC is being shut down by hand (power button or lock-screen Shut down) after Valorant - set Control Panel > Power Options > "Choose what the power buttons do" > "When I press the power button" = "Do nothing" (and ask whoever plays Valorant at night to leave the PC on, not press the button or pick Shut down).
