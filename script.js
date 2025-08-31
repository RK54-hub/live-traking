
		// Initialize map
		var map = L.map('map').setView([20.5937, 78.9629], 5); // Centered on India

		// Add OpenStreetMap tiles
		L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
			maxZoom: 19,
			attribution: '© OpenStreetMap contributors'
		}).addTo(map);

		// Marker for user location
		var marker = null;
		var accuracyCircle = null;

		// Info box
		var info = document.getElementById('info');

		// Function to update marker and map
		function updatePosition(lat, lng, accuracy) {
			if (marker) {
				marker.setLatLng([lat, lng]);
			} else {
				marker = L.marker([lat, lng], {title: 'Your Location'}).addTo(map);
			}
			if (accuracyCircle) {
				accuracyCircle.setLatLng([lat, lng]);
				accuracyCircle.setRadius(accuracy);
			} else {
				accuracyCircle = L.circle([lat, lng], {radius: accuracy, color: '#136aec', fillColor: '#136aec', fillOpacity: 0.15}).addTo(map);
			}
			map.setView([lat, lng], 16);
			info.textContent = `Lat: ${lat.toFixed(5)}, Lng: ${lng.toFixed(5)}, Accuracy: ${Math.round(accuracy)}m`;
		}


		// Improved Geolocation tracking
		function handlePosition(pos) {
			var lat = pos.coords.latitude;
			var lng = pos.coords.longitude;
			var accuracy = pos.coords.accuracy;
			updatePosition(lat, lng, accuracy);
		}

		function handleError(err) {
			let message = '';
			switch (err.code) {
				case err.PERMISSION_DENIED:
					message = 'Location permission denied. Please allow location access.';
					break;
				case err.POSITION_UNAVAILABLE:
					message = 'Location information is unavailable.';
					break;
				case err.TIMEOUT:
					message = 'Location request timed out. Try again.';
					break;
				default:
					message = 'An unknown error occurred.';
			}
			info.textContent = 'Geolocation error: ' + message;
		}

		if (navigator.geolocation) {
			// Try to get current position first for faster initial fix
			navigator.geolocation.getCurrentPosition(handlePosition, handleError, {
				enableHighAccuracy: true,
				timeout: 15000,
				maximumAge: 0
			});
			// Then watch for updates
			navigator.geolocation.watchPosition(handlePosition, handleError, {
				enableHighAccuracy: true,
				timeout: 15000,
				maximumAge: 0
			});
		} else {
			info.textContent = 'Geolocation is not supported by your browser.';
		}

		// Add map controls (zoom, layers, etc. are built-in)
		// Add a sample marker (like Google Maps)
		var sampleMarker = L.marker([20.5937, 78.9629]).addTo(map);
		sampleMarker.bindPopup('Sample Marker (India)').openPopup();
	