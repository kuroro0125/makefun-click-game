// Inventory bar: a wooden tray of up to 10 item slots along the bottom of the screen.
import { ITEMS } from '../data/items.js';
import { itemIcons } from '../art/item-icons.js';
import { PAL, reg, fillRR, txt } from './ui-state.js';

export const TRAY_X = 316, TRAY_H = 78, SLOT = 58, GAP = 7;

export function drawInventoryBar(view) {
  const { ctx, w, h, state, ui } = view;
  if (!view.shot && view.dialogue && view.dialogue.active) return;
  const y = h - TRAY_H - 6;

  // Wooden tray.
  fillRR(ctx, TRAY_X - 8, y, w - TRAY_X - 4, TRAY_H, 10, PAL.wood, PAL.woodDark);
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let i = 1; i < 4; i++) ctx.fillRect(TRAY_X - 8, y + i * (TRAY_H / 4), w - TRAY_X - 4, 1);

  // SATCHEL engraved vertically along the tray's left inside edge, clear of every slot.
  ctx.save();
  ctx.translate(TRAY_X - 1, y + TRAY_H / 2);
  ctx.rotate(-Math.PI / 2);
  txt(ctx, 'SATCHEL', 0, 3, 'bold 9px Georgia, serif', '#d9c491', 'center');
  ctx.restore();

  for (let i = 0; i < 10; i++) {
    const x = TRAY_X + 6 + i * (SLOT + GAP);
    const id = state.inventory[i];
    const selected = id && state.selectedItem === id;
    fillRR(ctx, x, y + 10, SLOT, SLOT, 8, selected ? '#8a5f22' : 'rgba(20,14,8,0.45)', selected ? PAL.amber : '#3d2b18');
    if (selected) { ctx.shadowColor = PAL.amber; ctx.shadowBlur = 10; fillRR(ctx, x, y + 10, SLOT, SLOT, 8, null, PAL.amber); ctx.shadowBlur = 0; }
    if (!id) continue;
    reg(ui, 'slot:' + i, x, y + 10, SLOT, SLOT);
    const draw = itemIcons[id];
    if (draw) {
      // Icons paint in a 36px box from the draw point, so their centre is +18,+18 from it.
      ctx.beginPath(); ctx.arc(x + SLOT / 2 + 18, y + 10 + 21 + 18, 21, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(240,225,190,0.20)'; ctx.fill();
      draw(ctx, x + SLOT / 2, y + 10 + 21, 36);
    }
    // Full item name under the icon, shrunk to fit the slot width (never ellipsised).
    const name = (ITEMS[id] && ITEMS[id].name) || id;
    let size = 9;
    ctx.font = size + 'px Georgia, serif';
    while (size > 6.5 && ctx.measureText(name).width > SLOT - 4) { size -= 0.5; ctx.font = size + 'px Georgia, serif'; }
    txt(ctx, name, x + SLOT / 2, y + 10 + SLOT - 4, size + 'px Georgia, serif', selected ? '#ffe9a8' : '#cbb98f', 'center');
  }
}
