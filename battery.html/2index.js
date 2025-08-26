
    navigator.getBattery().then(battery => {
      function updateBatteryStatus() {
        const levelElem = document.getElementById('level');
        const statusText = document.getElementById('status');
        const level = Math.round(battery.level * 100);

        // Update width
        levelElem.style.width = level + '%';

        // Update color
        if (level <= 20) {
          levelElem.style.backgroundColor = 'red';
        } else if (level <= 80) {
          levelElem.style.backgroundColor = 'yellow';
        } else {
          levelElem.style.backgroundColor = 'limegreen';
        }

        // Status text
        statusText.textContent = `Battery: ${level}% ${battery.charging ? '(Charging)' : '(Discharging)'}`;
      }

      // Initial update
      updateBatteryStatus();

      // Add event listeners for real-time changes
      battery.addEventListener('levelchange', updateBatteryStatus);
      battery.addEventListener('chargingchange', updateBatteryStatus);
    });

