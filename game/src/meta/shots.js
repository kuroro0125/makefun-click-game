// Engineered screenshot seeds: fixed scene, inventory, flags, dialogue and objective per shot name.

const COVER_OBJECTIVE = "Light Bram's lantern and cross the water";

export function seedShot(name) {
  switch (name) {
    case 'cover':
      return {
        scene: 'harbor-square',
        inventory: ['parcel', 'brass-key'],
        flags: { gotParcel: true, 'visited_post-office': true, 'visited_harbor-square': true },
        dialogue: [['Pippa', "The moon-bell won't wait. One parcel, one lighthouse."]],
        objective: COVER_OBJECTIVE,
      };
    case 'clockshop':
      return {
        scene: 'clock-shop',
        inventory: ['small-gear', 'gate-crank'],
        flags: { gearGiven: false, 'visited_harbor-square': true, 'visited_clock-shop': true },
        dialogue: [['Odile', 'You smell of rain and rope-tar, courier. That gear — gently, please.']],
        objective: 'Help Odile mend the town clock',
      };
    case 'lamp':
      return {
        scene: 'lamp-room',
        inventory: ['bell-rope', 'bell-clapper'],
        flags: { lampLit: true, parcelOpened: true, 'visited_far-shore': true, 'visited_lamp-room': true },
        dialogue: [['Sef', 'There she is. Forty years I have kept this light, and tonight it keeps me.']],
        objective: 'Ring the moon-bell',
      };
    case 'map':
      return {
        scene: 'harbor-square',
        inventory: ['parcel', 'brass-key', 'matches'],
        flags: {
          gotParcel: true,
          'visited_post-office': true, 'visited_harbor-square': true,
          'visited_dock': true, 'visited_clock-shop': true,
        },
        dialogue: null,
        objective: COVER_OBJECTIVE,
        openPanel: 'map',
      };
    default:
      return null;
  }
}
