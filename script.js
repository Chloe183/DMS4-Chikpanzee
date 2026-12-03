
    /**
     * 1. SMART DISH IMAGE DICTIONARY (Keyword-to-photo matching)
     */
    const DISH_IMAGE_DATABASE = [
      { keywords: ['pho', 'phở', 'beef noodle'], img: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['bun bo', 'bún bò', 'spicy beef'], img: 'https://images.unsplash.com/photo-1576577445504-6af96477db52?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['bun cha', 'bún chả', 'grilled pork noodle'], img: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['bun dau', 'bún đậu', 'tofu platter'], img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['broken rice', 'com tam', 'cơm tấm', 'rice'], img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['banh mi', 'bánh mì', 'baguette', 'sandwich'], img: 'https://images.unsplash.com/photo-1600454309261-3dc9b7597637?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['hotpot', 'lau', 'lẩu', 'tomyum', 'haidilao'], img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['bbq', 'grill', 'nuong', 'nướng', 'korean', 'steak'], img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['chicken', 'fried chicken', 'wings', 'gà'], img: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['ramen', 'spicy noodle', 'udon', 'noodle'], img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['sushi', 'sashimi', 'japanese', 'salmon'], img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['pizza', 'pasta', 'spaghetti', 'italian'], img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['burger', 'cheeseburger', 'fries'], img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['boba', 'milk tea', 'coffee', 'cafe', 'matcha'], img: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['dimsum', 'dumpling', 'wonton', 'hu tieu'], img: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=700&q=80' },
      { keywords: ['salad', 'vegan', 'vegetarian', 'healthy', 'poke'], img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80' }
    ];

    const FALLBACK_FOOD_IMAGES = [
      'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80',
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80'
    ];

    const QUICK_SUGGEST_DISHES = [
      'Spicy Beef Noodle Soup',
      'Broken Rice with Grilled Pork',
      'Spicy Tomyum Hotpot',
      'Korean Charcoal BBQ',
      'Crispy Fried Chicken',
      'Rare Beef Pho',
      'Japanese Salmon Sushi',
      'Wood-Fired Pepperoni Pizza',
      'Smash Cheeseburger',
      'Dimsum & Wonton Soup'
    ];

    const AREA_PRESETS = [
      'Near Me (HCMC)',
      'District 1',
      'District 3',
      'Binh Thanh',
      'Thu Duc',
      'Phu Nhuan',
      'District 7'
    ];

    const BUDGET_OPTIONS = [
      { id: '$', label: '$ • Casual', sub: 'Under $4', rank: 1 },
      { id: '$$', label: '$$ • Mid-Range', sub: '$4 – $10', rank: 2 },
      { id: '$$$', label: '$$$ • Treat', sub: '$10+', rank: 3 }
    ];

    const PRESET_AMENITIES = [
      '❄️ Air Conditioning',
      '🔌 Power Outlets',
      '🪑 Large Group Table',
      '🛵 Parking Space',
      '📶 Wi-Fi',
      '🤫 Quiet Vibe'
    ];

    /**
     * Curated Spot & Signature Dish Database for Condition-Based Recommendations
     */
    const CURATED_SPOTS_DB = [
      {
        id: 'spot-1',
        name: 'Saigon Hearth Broken Rice',
        signatureDish: 'Broken Rice with Grilled Pork',
        budgetId: '$',
        priceLabel: '$2.50 – $4',
        distance: '450m',
        amenities: ['❄️ Air Conditioning', '🛵 Parking Space', '🪑 Large Group Table'],
        img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80'
      },
      {
        id: 'spot-2',
        name: 'Heritage Pho House',
        signatureDish: 'Rare Beef Pho',
        budgetId: '$',
        priceLabel: '$3 – $4.50',
        distance: '700m',
        amenities: ['❄️ Air Conditioning', '🛵 Parking Space', '🤫 Quiet Vibe'],
        img: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=700&q=80'
      },
      {
        id: 'spot-3',
        name: 'Co-Eat Ramen & Noodle Bar',
        signatureDish: 'Spicy Korean Ramen',
        budgetId: '$$',
        priceLabel: '$4 – $7',
        distance: '550m',
        amenities: ['❄️ Air Conditioning', '🔌 Power Outlets', '📶 Wi-Fi'],
        img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=700&q=80'
      },
      {
        id: 'spot-4',
        name: 'Bubbling Pot Tomyum Kitchen',
        signatureDish: 'Spicy Tomyum Hotpot',
        budgetId: '$$',
        priceLabel: '$6 – $10',
        distance: '1.1km',
        amenities: ['❄️ Air Conditioning', '🪑 Large Group Table', '🛵 Parking Space'],
        img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=700&q=80'
      },
      {
        id: 'spot-5',
        name: 'Ember & Smoke Korean BBQ',
        signatureDish: 'Korean Charcoal BBQ',
        budgetId: '$$$',
        priceLabel: '$10 – $18',
        distance: '1.4km',
        amenities: ['❄️ Air Conditioning', '🪑 Large Group Table', '🛵 Parking Space', '🤫 Quiet Vibe'],
        img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80'
      },
      {
        id: 'spot-6',
        name: 'Sakura Sushi & Roll Lounge',
        signatureDish: 'Japanese Salmon Sushi',
        budgetId: '$$$',
        priceLabel: '$12 – $22',
        distance: '1.7km',
        amenities: ['❄️ Air Conditioning', '🔌 Power Outlets', '📶 Wi-Fi', '🤫 Quiet Vibe'],
        img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=700&q=80'
      },
      {
        id: 'spot-7',
        name: 'Skillet Banh Mi & Study Cafe',
        signatureDish: 'Sizzling Banh Mi Platter',
        budgetId: '$',
        priceLabel: '$2 – $3.80',
        distance: '350m',
        amenities: ['🔌 Power Outlets', '📶 Wi-Fi', '🛵 Parking Space'],
        img: 'https://images.unsplash.com/photo-1600454309261-3dc9b7597637?auto=format&fit=crop&w=700&q=80'
      },
      {
        id: 'spot-8',
        name: 'Brick Oven Pizza & Pasta Co.',
        signatureDish: 'Wood-Fired Pepperoni Pizza',
        budgetId: '$$',
        priceLabel: '$6 – $11',
        distance: '950m',
        amenities: ['❄️ Air Conditioning', '🪑 Large Group Table', '📶 Wi-Fi'],
        img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80'
      }
    ];

    /**
     * 2. APPLICATION STATE
     */
    let appState = {
      mode: 'pass', // 'pass' | 'online'
      area: 'Near Me (HCMC)',
      participantsCount: 3,

      // Online room state
      roomCode: 'ANT-842',
      onlineMembers: [], // { id, name, isHost, isBot, r1Done, r2Done }
      broadcastChannel: null,

      // Round 1 state
      r1CurrentPlayer: 1,
      selectedBudget: '$$',
      selectedAmenities: new Set(['❄️ Air Conditioning', '🛵 Parking Space']),
      customAmenitiesPool: [...PRESET_AMENITIES],
      allBudgets: [],
      allAmenities: new Set(),

      // Anonymous dish/spot pool
      tempCustomImage: null,
      dishes: [], // { id, name, imageUrl, authorKey }

      // Round 2 state (Veto)
      r2CurrentPlayer: 1,
      totalVetoes: {}, // dishId -> count
      r2CurrentTurnVetoes: new Set(),
      slashingIds: new Set(),

      // Results state
      selectedWinnerId: null,
      tieResolved: false
    };

    /**
     * 3. SMART IMAGE RESOLVER
     */
    function resolveFoodImage(dishName) {
      if (!dishName || !dishName.trim()) {
        return FALLBACK_FOOD_IMAGES[0];
      }
      const lower = dishName.toLowerCase().trim();
      for (const entry of DISH_IMAGE_DATABASE) {
        if (entry.keywords.some(kw => lower.includes(kw))) {
          return entry.img;
        }
      }
      let hash = 0;
      for (let i = 0; i < lower.length; i++) {
        hash = lower.charCodeAt(i) + ((hash << 5) - hash);
      }
      return FALLBACK_FOOD_IMAGES[Math.abs(hash) % FALLBACK_FOOD_IMAGES.length];
    }

    /**
     * 4. NAVIGATION & HEADER HELPERS
     */
    function showScreen(screenId) {
      const allScreens = [
        'screen-home',
        'screen-pass-setup',
        'screen-online-lobby',
        'screen-round1',
        'screen-online-wait',
        'screen-checkpoint',
        'screen-round2',
        'screen-results',
        'screen-place'
      ];
      allScreens.forEach(id => document.getElementById(id).classList.add('hidden'));
      document.getElementById(screenId).classList.remove('hidden');

      const modeBadge = document.getElementById('mode-badge');
      const stepPills = document.getElementById('step-pills');

      if (screenId === 'screen-home') {
        modeBadge.classList.add('hidden');
        stepPills.classList.add('hidden');
        stepPills.classList.remove('flex');
        document.getElementById('header-subtitle').textContent = "Eat or aren't? Settle the meal fast";
      } else {
        modeBadge.classList.remove('hidden');
        modeBadge.textContent = appState.mode === 'pass' ? 'Pass Mode' : `Online • ${appState.roomCode}`;
        modeBadge.className = `px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
          appState.mode === 'pass'
            ? 'bg-orange-500/15 text-orange-300 border border-orange-500/30'
            : 'bg-blue-500/15 text-blue-300 border border-blue-500/30'
        }`;

        stepPills.classList.remove('hidden');
        stepPills.classList.add('flex');
        updateStepPills(screenId);
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function updateStepPills(screenId) {
      const p1 = document.getElementById('pill-1');
      const p2 = document.getElementById('pill-2');
      const p3 = document.getElementById('pill-3');

      const activeClass = 'px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FF3B30] text-white';
      const doneClass = 'px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300';
      const idleClass = 'px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-zinc-800 text-zinc-500';

      if (['screen-pass-setup', 'screen-online-lobby', 'screen-round1', 'screen-online-wait', 'screen-checkpoint'].includes(screenId)) {
        p1.className = activeClass;
        p2.className = idleClass;
        p3.className = idleClass;
      } else if (screenId === 'screen-round2') {
        p1.className = doneClass;
        p2.className = activeClass;
        p3.className = idleClass;
      } else {
        p1.className = doneClass;
        p2.className = doneClass;
        p3.className = activeClass;
      }
    }

    function goHome() {
      if (appState.broadcastChannel) {
        appState.broadcastChannel.close();
        appState.broadcastChannel = null;
      }
      if (onlineWaitTimer) clearInterval(onlineWaitTimer);
      showScreen('screen-home');
    }

    /**
     * 5. MODE SELECTION (HOME SCREEN)
     */
    function selectMode(mode) {
      appState.mode = mode;
      appState.dishes = [];
      appState.allBudgets = [];
      appState.allAmenities = new Set();
      appState.totalVetoes = {};
      appState.selectedWinnerId = null;
      appState.tieResolved = false;

      if (mode === 'pass') {
        appState.participantsCount = 3;
        document.getElementById('pass-count-display').textContent = '3';
        renderAreaChips('pass-area-chips', 'pass');
        showScreen('screen-pass-setup');
      } else {
        initOnlineRoomLobby();
      }
    }

    function renderAreaChips(containerId, context) {
      const container = document.getElementById(containerId);
      container.innerHTML = '';
      AREA_PRESETS.forEach(area => {
        const isSelected = appState.area === area;
        const btn = document.createElement('button');
        btn.className = `px-3 py-1.5 rounded-xl text-xs font-bold transition ${
          isSelected
            ? 'bg-white text-zinc-950 shadow-sm'
            : 'bg-zinc-950 text-zinc-400 border border-zinc-800 hover:border-zinc-700 hover:text-zinc-200'
        }`;
        btn.textContent = area;
        btn.onclick = () => {
          appState.area = area;
          renderAreaChips(containerId, context);
        };
        container.appendChild(btn);
      });
    }

    function detectUserLocation(context) {
      const statusEl = document.getElementById('pass-gps-status');
      if (!navigator.geolocation) {
        appState.area = 'GPS Current Location';
        renderAreaChips(`${context}-area-chips`, context);
        return;
      }
      if (statusEl) {
        statusEl.classList.remove('hidden');
        statusEl.textContent = 'Detecting GPS location...';
      }
      navigator.geolocation.getCurrentPosition(
        () => {
          appState.area = 'GPS Current Location';
          if (!AREA_PRESETS.includes(appState.area)) AREA_PRESETS.unshift(appState.area);
          renderAreaChips(`${context}-area-chips`, context);
          if (statusEl) statusEl.textContent = '✓ GPS location locked for Google Maps!';
        },
        () => {
          appState.area = 'Near Me (HCMC)';
          renderAreaChips(`${context}-area-chips`, context);
          if (statusEl) statusEl.textContent = 'Using default Near Me (HCMC) area';
        }
      );
    }

    /**
     * 6. MODE A: PASS-THE-DEVICE SETUP
     */
    function adjustPassParticipants(delta) {
      const next = Math.min(10, Math.max(2, appState.participantsCount + delta));
      appState.participantsCount = next;
      document.getElementById('pass-count-display').textContent = String(next);
    }

    function startPassModeRound1() {
      appState.r1CurrentPlayer = 1;
      document.getElementById('header-subtitle').textContent = 'Round 1: Needs & Anonymous Picks';
      showScreen('screen-round1');
      showRound1PrivacyCover();
    }

    /**
     * 7. MODE B: ONLINE ROOM WITH QR CODE & BROADCASTCHANNEL SYNC
     */
    function generateRoomCode() {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let code = 'ANT-';
      for (let i = 0; i < 3; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return code;
    }

    function initOnlineRoomLobby(existingCode = null) {
      appState.roomCode = existingCode || generateRoomCode();
      document.getElementById('online-room-code').textContent = appState.roomCode;
      document.getElementById('header-subtitle').textContent = `Online Room • ${appState.roomCode}`;

      const urlObj = new URL(window.location.href);
      urlObj.searchParams.set('room', appState.roomCode);
      const shareUrl = urlObj.toString();
      document.getElementById('online-share-url').value = shareUrl;

      // Render real scannable QR Code
      const qrBox = document.getElementById('qrcode-box');
      qrBox.innerHTML = '';
      if (typeof QRCode !== 'undefined') {
        new QRCode(qrBox, {
          text: shareUrl,
          width: 152,
          height: 152,
          colorDark: '#09090B',
          colorLight: '#FFFFFF',
          correctLevel: QRCode.CorrectLevel.M
        });
      } else {
        qrBox.innerHTML = `<div class="w-36 h-36 bg-zinc-950 text-white flex items-center justify-center font-extrabold rounded-xl">${appState.roomCode}</div>`;
      }

      const isJoining = Boolean(existingCode);
      appState.onlineMembers = [
        {
          id: 'me-' + Math.random().toString(36).slice(2, 6),
          name: isJoining ? 'You (Guest)' : 'You (Host)',
          isHost: !isJoining,
          isBot: false,
          r1Done: false,
          r2Done: false
        }
      ];

      if (isJoining) {
        appState.onlineMembers.unshift({
          id: 'host-sim',
          name: 'Alex (Host)',
          isHost: true,
          isBot: true,
          r1Done: false,
          r2Done: false
        });
      }

      setupBroadcastSync();
      renderAreaChips('online-area-chips', 'online');
      renderOnlineRoster();
      showScreen('screen-online-lobby');
    }

    function joinRoomByCode() {
      const raw = document.getElementById('home-join-code').value.trim().toUpperCase();
      const errEl = document.getElementById('home-join-error');
      if (!raw || raw.length < 3) {
        errEl.textContent = 'Please enter a valid room code (e.g. ANT-842)';
        errEl.classList.remove('hidden');
        return;
      }
      errEl.classList.add('hidden');
      appState.mode = 'online';
      appState.dishes = [];
      appState.allBudgets = [];
      appState.allAmenities = new Set();
      initOnlineRoomLobby(raw.startsWith('ANT-') ? raw : `ANT-${raw}`);
    }

    function setupBroadcastSync() {
      if (appState.broadcastChannel) appState.broadcastChannel.close();
      if (!('BroadcastChannel' in window)) return;

      const channelName = `ant_room_${appState.roomCode}`;
      appState.broadcastChannel = new BroadcastChannel(channelName);

      const myMember = appState.onlineMembers.find(m => !m.isBot);
      if (myMember) {
        appState.broadcastChannel.postMessage({ type: 'PEER_JOIN', member: myMember });
      }

      appState.broadcastChannel.onmessage = (event) => {
        const msg = event.data;
        if (!msg) return;

        if (msg.type === 'PEER_JOIN') {
          if (!appState.onlineMembers.some(m => m.id === msg.member.id)) {
            appState.onlineMembers.push({ ...msg.member, isHost: false, isBot: false });
            renderOnlineRoster();
            appState.broadcastChannel.postMessage({ type: 'SYNC_STATE', state: serializeOnlineSync() });
          }
        } else if (msg.type === 'SYNC_STATE') {
          mergeOnlineSync(msg.state);
        } else if (msg.type === 'START_ROUND_1') {
          if (!document.getElementById('screen-online-lobby').classList.contains('hidden')) {
            startOnlineRound1(true);
          }
        }
      };
    }

    function serializeOnlineSync() {
      return {
        members: appState.onlineMembers,
        dishes: appState.dishes,
        allBudgets: appState.allBudgets,
        allAmenities: Array.from(appState.allAmenities),
        totalVetoes: appState.totalVetoes
      };
    }

    function mergeOnlineSync(remote) {
      if (!remote) return;
      remote.members.forEach(rm => {
        const idx = appState.onlineMembers.findIndex(m => m.id === rm.id);
        if (idx === -1) {
          appState.onlineMembers.push(rm);
        } else {
          appState.onlineMembers[idx].r1Done = appState.onlineMembers[idx].r1Done || rm.r1Done;
          appState.onlineMembers[idx].r2Done = appState.onlineMembers[idx].r2Done || rm.r2Done;
        }
      });

      remote.dishes.forEach(rd => {
        if (!appState.dishes.some(d => d.id === rd.id)) {
          appState.dishes.push(rd);
        }
      });

      remote.allAmenities.forEach(a => appState.allAmenities.add(a));
      if (remote.totalVetoes) {
        Object.keys(remote.totalVetoes).forEach(k => {
          appState.totalVetoes[k] = Math.max(appState.totalVetoes[k] || 0, remote.totalVetoes[k]);
        });
      }

      renderOnlineRoster();
      renderRound1Pool();
      checkOnlineSyncProgress();
    }

    const SIMULATED_FRIEND_NAMES = ['Chloe', 'Liam', 'Maya', 'Noah', 'Zoe', 'Ethan'];

    function simulatePeerJoin() {
      const usedNames = appState.onlineMembers.map(m => m.name);
      const nextName = SIMULATED_FRIEND_NAMES.find(n => !usedNames.includes(n)) || `Guest #${appState.onlineMembers.length + 1}`;
      appState.onlineMembers.push({
        id: 'bot-' + Date.now() + Math.random().toString(36).slice(2, 5),
        name: nextName,
        isHost: false,
        isBot: true,
        r1Done: false,
        r2Done: false
      });
      renderOnlineRoster();
    }

    function renderOnlineRoster() {
      const list = document.getElementById('online-roster-list');
      document.getElementById('online-member-count').textContent = appState.onlineMembers.length;
      list.innerHTML = '';

      appState.onlineMembers.forEach(m => {
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between px-3 py-2 rounded-xl bg-zinc-950/90 border border-zinc-800';
        row.innerHTML = `
          <div class="flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-full bg-blue-600 text-white font-extrabold text-xs flex items-center justify-center">
              ${m.name.charAt(0)}
            </span>
            <div>
              <p class="text-xs font-extrabold text-white">${m.name}</p>
              <span class="text-[10px] text-emerald-400 font-bold">● Connected</span>
            </div>
          </div>
          ${m.isHost ? '<span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-extrabold">Host</span>' : ''}
        `;
        list.appendChild(row);
      });
    }

    function copyRoomLink() {
      const input = document.getElementById('online-share-url');
      input.select();
      document.execCommand('copy');
      const btn = document.getElementById('copy-link-btn');
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = 'Copy'), 1800);
    }

    function startOnlineRound1(fromBroadcast = false) {
      if (appState.onlineMembers.length === 1) {
        simulatePeerJoin();
      }
      appState.participantsCount = appState.onlineMembers.length;
      if (!fromBroadcast && appState.broadcastChannel) {
        appState.broadcastChannel.postMessage({ type: 'START_ROUND_1' });
      }

      document.getElementById('header-subtitle').textContent = `Round 1 • Room ${appState.roomCode}`;
      showScreen('screen-round1');
      document.getElementById('r1-privacy-cover').classList.add('hidden');
      document.getElementById('r1-active-form').classList.remove('hidden');

      document.getElementById('r1-turn-pill').textContent = `Room ${appState.roomCode} • Your Turn`;
      document.getElementById('r1-submit-btn-text').textContent = 'Submit My Needs & Picks →';
      setupRound1FormUI();
    }

    /**
     * 8. ROUND 1: CONDITIONS + SMART RECOMMENDATIONS + ANONYMOUS SUBMISSIONS
     */
    function showRound1PrivacyCover() {
      const p = appState.r1CurrentPlayer;
      const total = appState.participantsCount;

      document.getElementById('r1-privacy-cover').classList.remove('hidden');
      document.getElementById('r1-active-form').classList.add('hidden');

      document.getElementById('r1-cover-badge').textContent = `Round 1 • Turn ${p} / ${total}`;
      document.getElementById('r1-cover-player').textContent = `Participant #${p}`;
      document.getElementById('r1-cover-btn-name').textContent = `Participant #${p}`;
    }

    function unlockRound1Turn() {
      document.getElementById('r1-privacy-cover').classList.add('hidden');
      document.getElementById('r1-active-form').classList.remove('hidden');

      const p = appState.r1CurrentPlayer;
      const total = appState.participantsCount;
      document.getElementById('r1-turn-pill').textContent = `Round 1 • Participant #${p} / ${total}`;
      document.getElementById('r1-submit-btn-text').textContent =
        p < total ? `Done & Pass to Participant #${p + 1} →` : 'Finish Round 1 → Lock Shortlist';

      setupRound1FormUI();
    }

    function setupRound1FormUI() {
      appState.selectedBudget = '$$';
      appState.selectedAmenities = new Set(['❄️ Air Conditioning', '🛵 Parking Space']);
      appState.tempCustomImage = null;
      document.getElementById('r1-dish-name-input').value = '';
      document.getElementById('r1-dish-preview-img').src = FALLBACK_FOOD_IMAGES[0];
      document.getElementById('r1-img-badge').textContent = 'Auto Photo';
      document.getElementById('r1-reset-img-btn').classList.add('hidden');

      renderBudgetChips();
      renderAmenityChips();
      renderConditionRecommendations();
      renderQuickDishSuggestions();
      renderRound1Pool();
    }

    function renderBudgetChips() {
      const container = document.getElementById('r1-budget-chips');
      container.innerHTML = '';
      BUDGET_OPTIONS.forEach(b => {
        const active = appState.selectedBudget === b.id;
        const btn = document.createElement('button');
        btn.className = `py-2 px-2 rounded-xl text-left border transition ${
          active
            ? 'bg-white text-zinc-950 border-white shadow-sm'
            : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700'
        }`;
        btn.innerHTML = `
          <span class="block text-xs font-extrabold">${b.label}</span>
          <span class="block text-[10px] ${active ? 'text-zinc-600 font-bold' : 'text-zinc-500'}">${b.sub}</span>
        `;
        btn.onclick = () => {
          appState.selectedBudget = b.id;
          renderBudgetChips();
          renderConditionRecommendations();
        };
        container.appendChild(btn);
      });
    }

    function renderAmenityChips() {
      const container = document.getElementById('r1-amenity-chips');
      container.innerHTML = '';
      appState.customAmenitiesPool.forEach(amenity => {
        const active = appState.selectedAmenities.has(amenity);
        const btn = document.createElement('button');
        btn.className = `px-3 py-1.5 rounded-xl text-xs font-bold border transition active:scale-95 ${
          active
            ? 'bg-orange-500 text-zinc-950 border-orange-500 shadow-sm'
            : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-zinc-200'
        }`;
        btn.textContent = amenity;
        btn.onclick = () => {
          if (appState.selectedAmenities.has(amenity)) {
            appState.selectedAmenities.delete(amenity);
          } else {
            appState.selectedAmenities.add(amenity);
          }
          renderAmenityChips();
          renderConditionRecommendations();
        };
        container.appendChild(btn);
      });
    }

    function addCustomConstraint() {
      const input = document.getElementById('r1-custom-constraint-input');
      const val = input.value.trim();
      if (!val) return;
      const formatted = `✨ ${val}`;
      if (!appState.customAmenitiesPool.includes(formatted)) {
        appState.customAmenitiesPool.push(formatted);
      }
      appState.selectedAmenities.add(formatted);
      input.value = '';
      renderAmenityChips();
      renderConditionRecommendations();
    }

    /**
     * Dynamically scores & renders spot/dish matches based on selected budget & amenities
     */
    function renderConditionRecommendations() {
      const container = document.getElementById('r1-recommended-spots');
      const countBadge = document.getElementById('r1-rec-count');
      const subtitleEl = document.getElementById('r1-rec-subtitle');
      if (!container) return;

      const budgetRankMap = { '$': 1, '$$': 2, '$$$': 3 };
      const chosenBudgetRank = budgetRankMap[appState.selectedBudget] || 2;
      const chosenAmenities = Array.from(appState.selectedAmenities);

      subtitleEl.textContent = `Budget ${appState.selectedBudget} • ${chosenAmenities.length} conditions selected`;

      const scored = CURATED_SPOTS_DB.map(spot => {
        const spotRank = budgetRankMap[spot.budgetId] || 2;
        const budgetMatch = spot.budgetId === appState.selectedBudget
          ? 35
          : (spotRank <= chosenBudgetRank ? 20 : 5);

        const matchedAmenities = chosenAmenities.filter(a => spot.amenities.includes(a));
        const amenityScore = matchedAmenities.length * 22;
        const score = budgetMatch + amenityScore;

        return { spot, score, matchedAmenities };
      })
        .sort((a, b) => b.score - a.score)
        .slice(0, 4);

      countBadge.textContent = `${scored.length} matches`;
      container.innerHTML = '';

      scored.forEach(({ spot, score, matchedAmenities }) => {
        const itemLabel = `${spot.signatureDish} — ${spot.name}`;
        const alreadyAdded = appState.dishes.some(d => d.name === itemLabel);
        const matchPct = Math.min(99, Math.max(52, score + 14));

        const card = document.createElement('div');
        card.className = 'p-2.5 rounded-2xl bg-zinc-950/90 border border-zinc-800 flex items-center gap-2.5';
        card.innerHTML = `
          <img src="${spot.img}" alt="${spot.name}"
            onerror="this.src='https://placehold.co/150x150/f97316/ffffff?text=Spot'"
            class="w-14 h-14 rounded-xl object-cover shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between gap-1">
              <h4 class="text-xs font-extrabold text-white truncate">${spot.name}</h4>
              <span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-extrabold shrink-0">
                ${matchPct}% Match
              </span>
            </div>
            <p class="text-[11px] font-bold text-orange-400 truncate">
              ${spot.signatureDish} • ${spot.priceLabel}
            </p>
            <div class="flex flex-wrap gap-1 mt-1">
              <span class="text-[9px] font-bold text-zinc-400 bg-zinc-900 px-1.5 py-0.5 rounded">
                📍 ${spot.distance}
              </span>
              ${spot.amenities.slice(0, 2).map(am => `
                <span class="text-[9px] font-bold px-1.5 py-0.5 rounded ${
                  matchedAmenities.includes(am) ? 'bg-orange-500/20 text-orange-300' : 'bg-zinc-900 text-zinc-500'
                }">${am}</span>
              `).join('')}
            </div>
          </div>
          <button onclick="addRecommendedSpotToPool('${spot.id}')" ${alreadyAdded ? 'disabled' : ''}
            class="px-2.5 py-2 rounded-xl text-[10px] font-extrabold shrink-0 transition active:scale-95 ${
              alreadyAdded
                ? 'bg-zinc-800 text-zinc-500 cursor-default'
                : 'bg-white hover:bg-orange-400 text-zinc-950 shadow-sm'
            }">
            ${alreadyAdded ? 'Added' : '+ Add'}
          </button>
        `;
        container.appendChild(card);
      });
    }

    function addRecommendedSpotToPool(spotId) {
      const spot = CURATED_SPOTS_DB.find(s => s.id === spotId);
      if (!spot) return;

      const label = `${spot.signatureDish} — ${spot.name}`;
      if (appState.dishes.some(d => d.name === label)) return;

      const currentAuthorKey = appState.mode === 'pass' ? `pass-${appState.r1CurrentPlayer}` : 'online-me';

      appState.dishes.push({
        id: 'dish-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        name: label,
        imageUrl: spot.img,
        authorKey: currentAuthorKey
      });

      renderConditionRecommendations();
      renderRound1Pool();
    }

    function renderQuickDishSuggestions() {
      const container = document.getElementById('r1-quick-dishes');
      container.innerHTML = '';
      QUICK_SUGGEST_DISHES.forEach(dish => {
        const btn = document.createElement('button');
        btn.className = 'px-2.5 py-1 rounded-full bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-[11px] font-bold whitespace-nowrap transition';
        btn.textContent = `+ ${dish}`;
        btn.onclick = () => {
          const input = document.getElementById('r1-dish-name-input');
          input.value = dish;
          handleDishNameTyping(dish);
        };
        container.appendChild(btn);
      });
    }

    function handleDishNameTyping(value) {
      if (appState.tempCustomImage) return;
      const matchedUrl = resolveFoodImage(value);
      document.getElementById('r1-dish-preview-img').src = matchedUrl;
      document.getElementById('r1-img-badge').textContent = value.trim() ? 'Smart Match' : 'Auto Photo';
    }

    function handleDishFileUpload(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        appState.tempCustomImage = e.target.result;
        document.getElementById('r1-dish-preview-img').src = appState.tempCustomImage;
        document.getElementById('r1-img-badge').textContent = 'Custom Photo';
        document.getElementById('r1-reset-img-btn').classList.remove('hidden');
      };
      reader.readAsDataURL(file);
    }

    function resetCustomDishImage() {
      appState.tempCustomImage = null;
      document.getElementById('r1-dish-file-input').value = '';
      document.getElementById('r1-reset-img-btn').classList.add('hidden');
      handleDishNameTyping(document.getElementById('r1-dish-name-input').value);
    }

    function submitDishProposal() {
      const input = document.getElementById('r1-dish-name-input');
      const name = input.value.trim();
      if (!name) {
        input.focus();
        return;
      }

      const currentAuthorKey = appState.mode === 'pass' ? `pass-${appState.r1CurrentPlayer}` : 'online-me';
      const finalImage = appState.tempCustomImage || resolveFoodImage(name);

      appState.dishes.push({
        id: 'dish-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        name,
        imageUrl: finalImage,
        authorKey: currentAuthorKey
      });

      input.value = '';
      appState.tempCustomImage = null;
      document.getElementById('r1-dish-file-input').value = '';
      document.getElementById('r1-reset-img-btn').classList.add('hidden');
      document.getElementById('r1-dish-preview-img').src = FALLBACK_FOOD_IMAGES[0];
      document.getElementById('r1-img-badge').textContent = 'Auto Photo';

      renderRound1Pool();
    }

    function removeOwnDish(dishId) {
      appState.dishes = appState.dishes.filter(d => d.id !== dishId);
      renderConditionRecommendations();
      renderRound1Pool();
    }

    function renderRound1Pool() {
      const list = document.getElementById('r1-pool-list');
      document.getElementById('r1-pool-count').textContent = appState.dishes.length;
      list.innerHTML = '';

      if (appState.dishes.length === 0) {
        list.innerHTML = `
          <div class="p-4 rounded-2xl bg-zinc-950/70 border border-dashed border-zinc-800 text-center text-xs text-zinc-500">
            No dishes added yet. Pick a condition match or type your own craving above!
          </div>
        `;
        return;
      }

      const currentAuthorKey = appState.mode === 'pass' ? `pass-${appState.r1CurrentPlayer}` : 'online-me';

      appState.dishes.forEach(dish => {
        const isMine = dish.authorKey === currentAuthorKey;
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between p-2.5 rounded-2xl bg-zinc-950 border border-zinc-800';
        row.innerHTML = `
          <div class="flex items-center gap-3 min-w-0">
            <img src="${dish.imageUrl}" alt="${dish.name}"
              onerror="this.src='https://placehold.co/150x150/f97316/ffffff?text=Dish'"
              class="w-11 h-11 rounded-xl object-cover shrink-0" />
            <div class="min-w-0">
              <p class="text-xs font-extrabold text-white truncate">${dish.name}</p>
              <p class="text-[10px] text-zinc-500 font-semibold">Anonymous Submission • In Shortlist</p>
            </div>
          </div>
          ${isMine ? `
            <button onclick="removeOwnDish('${dish.id}')"
              class="px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 text-[11px] font-extrabold shrink-0">
              Remove
            </button>
          ` : `
            <span class="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-500 text-[10px] font-bold shrink-0">
              Locked
            </span>
          `}
        `;
        list.appendChild(row);
      });
    }

    function finishRound1Turn() {
      const pendingDish = document.getElementById('r1-dish-name-input').value.trim();
      if (pendingDish) {
        submitDishProposal();
      }

      appState.allBudgets.push(appState.selectedBudget);
      appState.selectedAmenities.forEach(a => appState.allAmenities.add(a));

      if (appState.mode === 'pass') {
        if (appState.r1CurrentPlayer < appState.participantsCount) {
          appState.r1CurrentPlayer += 1;
          showRound1PrivacyCover();
        } else {
          openCheckpointScreen();
        }
      } else {
        const me = appState.onlineMembers.find(m => !m.isBot);
        if (me) me.r1Done = true;

        if (appState.broadcastChannel) {
          appState.broadcastChannel.postMessage({ type: 'SYNC_STATE', state: serializeOnlineSync() });
        }

        enterOnlineWaitingRoom('r1');
      }
    }

    /**
     * 9. ONLINE WAITING ROOM & AUTO-TRANSITION LOGIC
     */
    let onlineWaitTimer = null;

    function enterOnlineWaitingRoom(phase) {
      showScreen('screen-online-wait');
      document.getElementById('wait-room-code').textContent = appState.roomCode;

      if (phase === 'r1') {
        document.getElementById('wait-phase-badge').textContent = 'Syncing Round 1';
        document.getElementById('wait-title').textContent = 'Waiting for everyone to finish...';
        document.getElementById('wait-subtitle').textContent =
          'The room will automatically enter Round 2 (Secret Vetoes) once 100% of members finish!';
      } else {
        document.getElementById('wait-phase-badge').textContent = 'Syncing Round 2';
        document.getElementById('wait-title').textContent = 'Tallying secret slashes...';
        document.getElementById('wait-subtitle').textContent =
          'Results will unlock automatically as soon as everyone locks in their vetoes!';
      }

      renderOnlineWaitChecklist(phase);

      if (onlineWaitTimer) clearInterval(onlineWaitTimer);
      onlineWaitTimer = setInterval(() => {
        const pendingBot = appState.onlineMembers.find(m => m.isBot && (phase === 'r1' ? !m.r1Done : !m.r2Done));
        if (pendingBot) {
          completeBotAction(pendingBot, phase);
          renderOnlineWaitChecklist(phase);
          checkOnlineSyncProgress(phase);
        } else {
          clearInterval(onlineWaitTimer);
          checkOnlineSyncProgress(phase);
        }
      }, 2200);
    }

    function completeBotAction(bot, phase) {
      if (phase === 'r1') {
        bot.r1Done = true;
        const samplePool = [
          'Spicy Tomyum Hotpot',
          'Korean Charcoal BBQ',
          'Crispy Fried Chicken',
          'Japanese Salmon Sushi',
          'Broken Rice with Grilled Pork'
        ];
        const existingNames = appState.dishes.map(d => d.name.toLowerCase());
        const pick = samplePool.find(s => !existingNames.includes(s.toLowerCase())) || 'Rare Beef Pho';
        appState.dishes.push({
          id: 'bot-dish-' + Date.now() + Math.random().toString(36).slice(2, 5),
          name: pick,
          imageUrl: resolveFoodImage(pick),
          authorKey: bot.id
        });
        appState.allAmenities.add('🔌 Power Outlets');
      } else {
        bot.r2Done = true;
        if (appState.dishes.length > 1) {
          const randDish = appState.dishes[Math.floor(Math.random() * appState.dishes.length)];
          appState.totalVetoes[randDish.id] = (appState.totalVetoes[randDish.id] || 0) + 1;
        }
      }
    }

    function fastForwardOnlinePeers() {
      const phase = document.getElementById('wait-phase-badge').textContent.includes('Round 1') ? 'r1' : 'r2';
      appState.onlineMembers.forEach(m => {
        if (m.isBot && (phase === 'r1' ? !m.r1Done : !m.r2Done)) {
          completeBotAction(m, phase);
        }
      });
      renderOnlineWaitChecklist(phase);
      checkOnlineSyncProgress(phase);
    }

    function renderOnlineWaitChecklist(phase) {
      const list = document.getElementById('wait-members-list');
      const doneCount = appState.onlineMembers.filter(m => (phase === 'r1' ? m.r1Done : m.r2Done)).length;
      const total = appState.onlineMembers.length;
      const pct = Math.round((doneCount / total) * 100);

      document.getElementById('wait-progress-text').textContent = `${doneCount} / ${total} Ready`;
      document.getElementById('wait-progress-bar').style.width = `${pct}%`;

      list.innerHTML = '';
      appState.onlineMembers.forEach(m => {
        const isDone = phase === 'r1' ? m.r1Done : m.r2Done;
        const item = document.createElement('div');
        item.className = 'flex items-center justify-between text-xs py-1';
        item.innerHTML = `
          <span class="font-bold text-zinc-200">${m.name}</span>
          ${isDone
            ? '<span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold text-[10px]">Ready ✓</span>'
            : '<span class="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-extrabold text-[10px] animate-pulse">Picking...</span>'
          }
        `;
        list.appendChild(item);
      });
    }

    function checkOnlineSyncProgress(phase = 'r1') {
      const allReady = appState.onlineMembers.every(m => (phase === 'r1' ? m.r1Done : m.r2Done));
      if (!allReady) return;

      if (onlineWaitTimer) clearInterval(onlineWaitTimer);
      setTimeout(() => {
        if (phase === 'r1') {
          openCheckpointScreen();
        } else {
          prepareResultsScreen(true);
        }
      }, 650);
    }

    /**
     * 10. CHECKPOINT SCREEN (AGGREGATED CONSTRAINTS & FINAL SHORTLIST)
     */
    function getGroupConsensusBudget() {
      if (appState.allBudgets.length === 0) return '$$';
      const rankMap = { '$': 1, '$$': 2, '$$$': 3 };
      const sorted = [...appState.allBudgets].sort((a, b) => (rankMap[a] || 2) - (rankMap[b] || 2));
      return sorted[0];
    }

    function openCheckpointScreen() {
      showScreen('screen-checkpoint');
      document.getElementById('header-subtitle').textContent = 'Shortlist Locked • Ready for R2';

      const consensusBudget = getGroupConsensusBudget();
      document.getElementById('checkpoint-budget-badge').textContent = `Budget: ${consensusBudget}`;

      const amenitiesBox = document.getElementById('checkpoint-amenities-list');
      amenitiesBox.innerHTML = '';
      if (appState.allAmenities.size === 0) {
        amenitiesBox.innerHTML = '<span class="text-xs text-zinc-500">No special venue constraints</span>';
      } else {
        appState.allAmenities.forEach(a => {
          const span = document.createElement('span');
          span.className = 'px-2.5 py-1 rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-200 text-[11px] font-bold';
          span.textContent = a;
          amenitiesBox.appendChild(span);
        });
      }

      renderCheckpointDishList();
    }

    function quickAddBackupDish(name) {
      appState.dishes.push({
        id: 'backup-' + Date.now() + Math.random().toString(36).slice(2, 5),
        name,
        imageUrl: resolveFoodImage(name),
        authorKey: 'system'
      });
      renderCheckpointDishList();
    }

    function renderCheckpointDishList() {
      const list = document.getElementById('checkpoint-dish-list');
      const count = appState.dishes.length;
      document.getElementById('checkpoint-dish-count').textContent = count;
      document.getElementById('checkpoint-hp-val').textContent = appState.participantsCount;

      const warnEl = document.getElementById('checkpoint-min-warning');
      const startBtn = document.getElementById('start-round2-btn');

      if (count < 2) {
        warnEl.classList.remove('hidden');
        startBtn.disabled = true;
        startBtn.classList.add('opacity-50', 'cursor-not-allowed');
      } else {
        warnEl.classList.add('hidden');
        startBtn.disabled = false;
        startBtn.classList.remove('opacity-50', 'cursor-not-allowed');
      }

      list.innerHTML = '';
      appState.dishes.forEach((dish, idx) => {
        const card = document.createElement('div');
        card.className = 'flex items-center gap-3 p-3 rounded-2xl bg-zinc-800/60 border border-zinc-800';
        card.innerHTML = `
          <span class="w-6 h-6 rounded-lg bg-zinc-900 text-zinc-400 font-extrabold text-xs flex items-center justify-center shrink-0">
            ${idx + 1}
          </span>
          <img src="${dish.imageUrl}" alt="${dish.name}"
            onerror="this.src='https://placehold.co/150x150/f97316/ffffff?text=Dish'"
            class="w-14 h-14 rounded-xl object-cover shrink-0" />
          <div class="flex-1 min-w-0">
            <h4 class="text-sm font-extrabold text-white truncate">${dish.name}</h4>
            <p class="text-[11px] text-zinc-500 font-semibold">Anonymous Pick • Ready for Round 2</p>
          </div>
          <span class="px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-300 text-[11px] font-extrabold shrink-0">
            ❤️ ${appState.participantsCount} HP
          </span>
        `;
        list.appendChild(card);
      });
    }

    /**
     * 11. ROUND 2: SECRET HP VETO SLASH
     */
    function startRound2() {
      appState.totalVetoes = {};
      appState.dishes.forEach(d => (appState.totalVetoes[d.id] = 0));
      appState.r2CurrentTurnVetoes = new Set();
      appState.slashingIds = new Set();

      const reminderParts = [getGroupConsensusBudget(), ...Array.from(appState.allAmenities).slice(0, 3)];
      document.getElementById('r2-constraints-reminder').textContent = `Group Needs: ${reminderParts.join(' • ')}`;

      showScreen('screen-round2');
      document.getElementById('header-subtitle').textContent = 'Round 2 • Secret HP Vetoes';

      if (appState.mode === 'pass') {
        appState.r2CurrentPlayer = 1;
        showRound2PrivacyCover();
      } else {
        document.getElementById('r2-privacy-cover').classList.add('hidden');
        document.getElementById('r2-active-view').classList.remove('hidden');
        document.getElementById('r2-turn-badge').innerHTML = `
          <span class="w-2 h-2 rounded-full bg-[#FF3B30]"></span>
          Room ${appState.roomCode} • Your Slash Turn
        `;
        document.getElementById('r2-finish-btn-text').textContent = 'Lock In My Vetoes →';
        renderRound2Options();
      }
    }

    function showRound2PrivacyCover() {
      const p = appState.r2CurrentPlayer;
      const total = appState.participantsCount;

      document.getElementById('r2-privacy-cover').classList.remove('hidden');
      document.getElementById('r2-active-view').classList.add('hidden');

      document.getElementById('r2-cover-badge').textContent = `Round 2 • Secret Veto (${p} / ${total})`;
      document.getElementById('r2-cover-player').textContent = `Participant #${p}`;
      document.getElementById('r2-cover-btn-name').textContent = `Participant #${p}`;
    }

    function unlockRound2Turn() {
      appState.r2CurrentTurnVetoes.clear();
      document.getElementById('r2-privacy-cover').classList.add('hidden');
      document.getElementById('r2-active-view').classList.remove('hidden');

      const p = appState.r2CurrentPlayer;
      const total = appState.participantsCount;

      document.getElementById('r2-turn-badge').innerHTML = `
        <span class="w-2 h-2 rounded-full bg-[#FF3B30]"></span>
        Participant #${p} / ${total}
      `;
      document.getElementById('r2-finish-btn-text').textContent =
        p < total ? `Done Slashing → Pass to Participant #${p + 1}` : 'Finish & Reveal Results!';

      renderRound2Options();
    }

    function renderRound2Options() {
      const container = document.getElementById('r2-options-list');
      container.innerHTML = '';
      document.getElementById('r2-my-veto-count').textContent = appState.r2CurrentTurnVetoes.size;

      appState.dishes.forEach(dish => {
        const isVetoedByMe = appState.r2CurrentTurnVetoes.has(dish.id);
        const isSlashing = appState.slashingIds.has(dish.id);

        const card = document.createElement('div');
        card.id = `r2-card-${dish.id}`;
        card.className = `relative rounded-3xl p-3.5 border-2 transition-all duration-300 select-none ${
          isVetoedByMe
            ? 'bg-red-950/50 border-red-500 shadow-md'
            : 'bg-zinc-800/60 border-zinc-800 hover:border-zinc-700'
        } ${isSlashing ? 'card-shake' : ''}`;

        card.innerHTML = `
          ${isSlashing ? `
            <div class="slash-overlay">
              <div class="slash-flash"></div>
              <div class="slash-line"></div>
            </div>
          ` : ''}

          <div class="flex gap-3.5 items-center">
            <div class="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-zinc-900">
              <img src="${dish.imageUrl}" alt="${dish.name}"
                onerror="this.src='https://placehold.co/200x200/f97316/ffffff?text=Dish'"
                class="w-full h-full object-cover transition duration-300 ${isVetoedByMe ? 'grayscale contrast-125 opacity-45' : ''}" />
              ${isVetoedByMe ? `
                <div class="absolute inset-0 bg-red-600/40 flex items-center justify-center">
                  <span class="px-2 py-0.5 bg-[#FF3B30] text-white text-[10px] font-extrabold tracking-wider uppercase rounded shadow">
                    VETOED
                  </span>
                </div>
              ` : ''}
            </div>

            <div class="flex-1 min-w-0">
              <h3 class="font-extrabold text-base leading-snug truncate ${
                isVetoedByMe ? 'line-through text-red-300 decoration-red-500 decoration-2' : 'text-white'
              }">
                ${dish.name}
              </h3>

              <p class="text-[11px] mt-0.5 truncate ${
                isVetoedByMe ? 'line-through text-red-400 decoration-red-500' : 'text-zinc-500'
              }">
                Anonymous Group Shortlist
              </p>

              <!-- CLASSIFIED / HIDDEN HP BAR -->
              <div class="mt-2.5">
                <div class="flex items-center justify-between text-[10px] font-extrabold mb-1">
                  <span class="${isVetoedByMe ? 'line-through text-red-400' : 'text-zinc-400'}">HEALTH POINTS</span>
                  <span class="${isVetoedByMe ? 'text-red-400' : 'text-zinc-400'}">
                    ${isVetoedByMe ? '💔 -1 HP SLASHED' : '🔒 HIDDEN UNTIL REVEAL'}
                  </span>
                </div>
                <div class="w-full h-3.5 rounded-full overflow-hidden bg-zinc-950 p-0.5 border ${
                  isVetoedByMe ? 'border-red-500/60' : 'border-zinc-700'
                }">
                  <div class="w-full h-full rounded-full mystery-hp-bar flex items-center justify-center">
                    <span class="text-[8px] font-extrabold tracking-widest text-white/90 uppercase">
                      ${isVetoedByMe ? 'SLASHED' : '??? / ??? HP'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Footer -->
          <div class="mt-3 pt-2.5 border-t ${isVetoedByMe ? 'border-red-500/30' : 'border-zinc-800'} flex items-center justify-between">
            <span class="text-[11px] font-medium ${isVetoedByMe ? 'line-through text-red-400' : 'text-zinc-400'}">
              ${isVetoedByMe ? 'Deducts 1 HP on reveal' : 'Tap Slash if you veto this pick'}
            </span>

            ${isVetoedByMe ? `
              <button onclick="undoVetoDish('${dish.id}')"
                class="px-3.5 py-1.5 rounded-xl bg-zinc-900 border border-red-400/50 hover:bg-red-950 text-red-300 text-xs font-extrabold active:scale-95 transition">
                Undo
              </button>
            ` : `
              <button onclick="triggerVetoSlash('${dish.id}')"
                class="px-4 py-1.5 rounded-xl bg-rose-500/15 hover:bg-[#FF3B30] text-rose-400 hover:text-white border border-rose-500/40 hover:border-[#FF3B30] text-xs font-extrabold active:scale-95 transition flex items-center gap-1.5">
                <span>⚔️</span>
                <span>SLASH</span>
              </button>
            `}
          </div>
        `;

        container.appendChild(card);
      });
    }

    function triggerVetoSlash(dishId) {
      if (appState.r2CurrentTurnVetoes.has(dishId) || appState.slashingIds.has(dishId)) return;

      appState.slashingIds.add(dishId);
      appState.r2CurrentTurnVetoes.add(dishId);
      renderRound2Options();

      setTimeout(() => {
        appState.slashingIds.delete(dishId);
        const cardEl = document.getElementById(`r2-card-${dishId}`);
        if (cardEl) {
          const overlay = cardEl.querySelector('.slash-overlay');
          if (overlay) overlay.remove();
          cardEl.classList.remove('card-shake');
        }
      }, 460);
    }

    function undoVetoDish(dishId) {
      appState.r2CurrentTurnVetoes.delete(dishId);
      appState.slashingIds.delete(dishId);
      renderRound2Options();
    }

    function finishRound2Turn() {
      appState.r2CurrentTurnVetoes.forEach(id => {
        appState.totalVetoes[id] = (appState.totalVetoes[id] || 0) + 1;
      });
      appState.r2CurrentTurnVetoes.clear();

      if (appState.mode === 'pass') {
        if (appState.r2CurrentPlayer < appState.participantsCount) {
          appState.r2CurrentPlayer += 1;
          showRound2PrivacyCover();
        } else {
          prepareResultsScreen(true);
        }
      } else {
        const me = appState.onlineMembers.find(m => !m.isBot);
        if (me) me.r2Done = true;
        if (appState.broadcastChannel) {
          appState.broadcastChannel.postMessage({ type: 'SYNC_STATE', state: serializeOnlineSync() });
        }
        enterOnlineWaitingRoom('r2');
      }
    }

    /**
     * 12. SCREEN 05: RESULTS, JUMPSCARE REVEAL & TIE-BREAKER
     */
    function getRankedDishes() {
      const maxHp = appState.participantsCount;
      const list = appState.dishes.map(dish => {
        const vetoes = appState.totalVetoes[dish.id] || 0;
        const remainingHp = Math.max(0, maxHp - vetoes);
        const hpPercent = Math.round((remainingHp / maxHp) * 100);
        return { ...dish, vetoes, remainingHp, maxHp, hpPercent };
      });

      list.sort((a, b) => {
        if (b.remainingHp !== a.remainingHp) return b.remainingHp - a.remainingHp;
        if (appState.selectedWinnerId) {
          if (a.id === appState.selectedWinnerId) return -1;
          if (b.id === appState.selectedWinnerId) return 1;
        }
        return 0;
      });

      return list;
    }

    function prepareResultsScreen(withJumpscare = true) {
      showScreen('screen-results');
      document.getElementById('header-subtitle').textContent = 'Results & HP Leaderboard';

      const ranked = getRankedDishes();
      const topHp = ranked[0].remainingHp;
      const tiedTop = ranked.filter(d => d.remainingHp === topHp);

      if (!appState.selectedWinnerId || !tiedTop.some(d => d.id === appState.selectedWinnerId)) {
        appState.selectedWinnerId = ranked[0].id;
      }

      renderResultsList();

      if (withJumpscare) {
        triggerWinnerJumpscare(ranked[0], tiedTop.length > 1);
      }
    }

    function triggerWinnerJumpscare(leader, isTied) {
      const overlay = document.getElementById('jumpscare-overlay');
      document.getElementById('jumpscare-img').src = leader.imageUrl;
      document.getElementById('jumpscare-title').textContent = isTied
        ? `${leader.name} (Co-Leader!)`
        : leader.name;
      document.getElementById('jumpscare-subtitle').textContent = isTied
        ? 'TIED FOR HIGHEST HP!'
        : '👑 THE ULTIMATE SURVIVOR!';
      document.getElementById('jumpscare-hp-badge').textContent =
        `${leader.remainingHp} / ${leader.maxHp} HP Remaining • ${leader.vetoes} Vetoes`;

      overlay.classList.remove('hidden');
    }

    function dismissJumpscare() {
      document.getElementById('jumpscare-overlay').classList.add('hidden');
    }

    function replayJumpscare() {
      const ranked = getRankedDishes();
      const winner = ranked.find(d => d.id === appState.selectedWinnerId) || ranked[0];
      const topHp = ranked[0].remainingHp;
      const tiedCount = ranked.filter(d => d.remainingHp === topHp).length;
      triggerWinnerJumpscare(winner, tiedCount > 1 && !appState.tieResolved);
    }

    function renderResultsList() {
      const ranked = getRankedDishes();
      const topHp = ranked[0].remainingHp;
      const tiedTop = ranked.filter(d => d.remainingHp === topHp);
      const hasTie = tiedTop.length > 1;

      const tieCard = document.getElementById('tie-breaker-card');
      if (hasTie) {
        tieCard.classList.remove('hidden');
        document.getElementById('tie-breaker-desc').textContent = appState.tieResolved
          ? `Roulette picked "${ranked[0].name}" as the group winner! Spin again anytime.`
          : `${tiedTop.length} picks tied at ${topHp}/${appState.participantsCount} HP! Spin the roulette to pick a winner.`;
      } else {
        tieCard.classList.add('hidden');
      }

      const container = document.getElementById('results-list');
      container.innerHTML = '';

      ranked.forEach((item, index) => {
        const isLeader = item.id === appState.selectedWinnerId;
        const isEliminated = item.remainingHp === 0;

        let hpBarColor = 'bg-emerald-500';
        let hpTextColor = 'text-emerald-400';
        if (item.hpPercent === 0) {
          hpBarColor = 'bg-rose-500';
          hpTextColor = 'text-rose-400';
        } else if (item.hpPercent <= 50) {
          hpBarColor = 'bg-amber-400';
          hpTextColor = 'text-amber-300';
        }

        const card = document.createElement('div');
        card.id = `result-card-${item.id}`;
        card.onclick = () => {
          if (item.remainingHp === topHp) {
            appState.selectedWinnerId = item.id;
            renderResultsList();
          }
        };

        card.className = `rounded-3xl p-4 border-2 transition-all duration-300 ${
          isLeader
            ? 'bg-gradient-to-br from-amber-500/15 via-zinc-800/90 to-orange-500/10 border-amber-400 shadow-lg cursor-pointer'
            : isEliminated
              ? 'bg-zinc-950/70 border-zinc-800/80 opacity-65'
              : 'bg-zinc-800/50 border-zinc-800'
        }`;

        card.innerHTML = `
          <div class="flex items-center gap-3.5">
            <div class="w-8 h-8 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 ${
              isLeader ? 'bg-amber-400 text-zinc-950' : 'bg-zinc-900 text-zinc-400'
            }">
              ${isLeader ? '👑' : `#${index + 1}`}
            </div>

            <img src="${item.imageUrl}" alt="${item.name}"
              onerror="this.src='https://placehold.co/150x150/f97316/ffffff?text=Dish'"
              class="w-16 h-16 rounded-2xl object-cover shrink-0 ${isEliminated ? 'grayscale' : ''}" />

            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-1.5">
                ${isLeader ? `<span class="px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 text-[10px] font-extrabold uppercase">Leading Pick</span>` : ''}
                ${isEliminated ? `<span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-extrabold uppercase">0 HP • Eliminated</span>` : ''}
              </div>

              <h3 class="font-extrabold text-sm text-white truncate mt-0.5">${item.name}</h3>
              <p class="text-[11px] text-zinc-500 truncate">Anonymous Group Pick</p>

              <!-- REVEALED HP BAR -->
              <div class="mt-2">
                <div class="flex items-center justify-between text-[11px] font-extrabold mb-1">
                  <span class="${hpTextColor}">❤️ ${item.remainingHp} / ${item.maxHp} HP</span>
                  <span class="text-zinc-400">${item.vetoes} vetoes</span>
                </div>
                <div class="w-full h-2.5 rounded-full bg-zinc-950 overflow-hidden">
                  <div class="h-full rounded-full ${hpBarColor} transition-all duration-700" style="width: ${item.hpPercent}%"></div>
                </div>
              </div>
            </div>
          </div>
        `;
        container.appendChild(card);
      });

      const currentWinner = ranked.find(d => d.id === appState.selectedWinnerId) || ranked[0];
      document.getElementById('go-to-place-btn').innerHTML = `
        <span>Find "${currentWinner.name}" on Maps →</span>
      `;
    }

    function runTieBreaker() {
      const ranked = getRankedDishes();
      const topHp = ranked[0].remainingHp;
      const tiedOptions = ranked.filter(d => d.remainingHp === topHp);
      if (tiedOptions.length < 2) return;

      const spinBtn = document.getElementById('spin-tie-btn');
      spinBtn.disabled = true;
      spinBtn.textContent = '🎲 Spinning Roulette...';

      let ticks = 0;
      const maxTicks = 16;
      const interval = setInterval(() => {
        tiedOptions.forEach(opt => {
          const el = document.getElementById(`result-card-${opt.id}`);
          if (el) el.classList.remove('roulette-active');
        });

        const pick = tiedOptions[ticks % tiedOptions.length];
        const activeEl = document.getElementById(`result-card-${pick.id}`);
        if (activeEl) activeEl.classList.add('roulette-active');

        ticks++;
        if (ticks >= maxTicks) {
          clearInterval(interval);
          const finalWinner = tiedOptions[Math.floor(Math.random() * tiedOptions.length)];
          appState.selectedWinnerId = finalWinner.id;
          appState.tieResolved = true;

          spinBtn.disabled = false;
          spinBtn.textContent = '⚡ Spin Tie-Breaker Roulette';

          renderResultsList();
          triggerWinnerJumpscare(finalWinner, false);
        }
      }, 95);
    }

    /**
     * 13. SCREEN 06: FIND THE PLACE ON GOOGLE MAPS
     */
    function goToFindPlace() {
      const ranked = getRankedDishes();
      const winner = ranked.find(d => d.id === appState.selectedWinnerId) || ranked[0];

      showScreen('screen-place');
      document.getElementById('header-subtitle').textContent = 'Find the Place on Maps';

      document.getElementById('place-hero-img').src = winner.imageUrl;
      document.getElementById('place-area-tag').textContent = `Area: ${appState.area}`;
      document.getElementById('place-dish-name').textContent = winner.name;
      document.getElementById('place-dish-inline').textContent = winner.name;
      document.getElementById('place-pitched-by').textContent = 'Anonymous Group Survivor • Ready to Go';
      document.getElementById('place-hp-summary').textContent =
        `${winner.remainingHp} / ${winner.maxHp} HP Remaining (${winner.vetoes} vetoes)`;
      document.getElementById('place-hp-pct').textContent = `${winner.hpPercent}%`;

      // Render Group Conditions Tags
      const tagsContainer = document.getElementById('place-constraints-tags');
      tagsContainer.innerHTML = '';

      const budgetTag = document.createElement('span');
      budgetTag.className = 'px-3 py-1 rounded-xl bg-white text-zinc-950 text-xs font-extrabold';
      budgetTag.textContent = `💰 Budget: ${getGroupConsensusBudget()}`;
      tagsContainer.appendChild(budgetTag);

      appState.allAmenities.forEach(a => {
        const badge = document.createElement('span');
        badge.className = 'px-3 py-1 rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-bold';
        badge.textContent = a;
        tagsContainer.appendChild(badge);
      });

      // Build smart Google Maps search queries
      const cleanArea = appState.area.includes('GPS') || appState.area.includes('Near Me') ? 'near me' : appState.area;
      const topAmenitiesClean = Array.from(appState.allAmenities)
        .map(a => a.replace(/^[^\w\s]+\s*/, ''))
        .slice(0, 2)
        .join(' ');

      const primaryQuery = `${winner.name} ${topAmenitiesClean} ${cleanArea}`.replace(/\s+/g, ' ').trim();
      const primaryUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(primaryQuery)}`;

      document.getElementById('primary-maps-link').href = primaryUrl;
      document.getElementById('primary-maps-btn-text').textContent = `Open in Google Maps`;

      const variantsBox = document.getElementById('place-map-variants');
      variantsBox.innerHTML = '';

      const variants = [
        {
          title: `🎯 "${winner.name}" + Group Amenities`,
          sub: `Searches: ${primaryQuery}`,
          query: primaryQuery
        },
        {
          title: `📍 Closest "${winner.name}" Near Me`,
          sub: `Quickest route based on your live GPS`,
          query: `${winner.name} near me`
        }
      ];

      variants.forEach(v => {
        const a = document.createElement('a');
        a.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.query)}`;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'flex items-center justify-between p-3.5 rounded-2xl bg-zinc-950/90 hover:bg-zinc-800 border border-zinc-800 hover:border-blue-500/50 transition';
        a.innerHTML = `
          <div class="min-w-0 pr-2">
            <p class="text-xs font-extrabold text-white truncate">${v.title}</p>
            <p class="text-[11px] text-zinc-400 truncate">${v.sub}</p>
          </div>
          <span class="text-blue-400 font-extrabold text-sm shrink-0">↗</span>
        `;
        variantsBox.appendChild(a);
      });
    }

    function backToResults() {
      prepareResultsScreen(false);
    }

    /**
     * 14. BOOTSTRAP ON LOAD (Check ?room=CODE query param for QR scan)
     */
    window.onload = function () {
      const params = new URLSearchParams(window.location.search);
      const roomParam = params.get('room');
      if (roomParam) {
        appState.mode = 'online';
        initOnlineRoomLobby(roomParam.toUpperCase());
      } else {
        showScreen('screen-home');
      }
    };
  