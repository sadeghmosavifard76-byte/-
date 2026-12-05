(() => {
  'use strict';

  const Core = window.LeatherAppCore;
  const Art = window.PersianLeatherArt;

  function buildJigsawPath(ctx, x, y, w, h, topTab, rightTab, bottomTab, leftTab) {
    const tabSize = Math.min(w, h) * 0.21;

    ctx.beginPath();
    ctx.moveTo(x, y);

    // Top edge (left -> right)
    if (topTab === 0) {
      ctx.lineTo(x + w, y);
    } else {
      const s = -topTab * tabSize;
      ctx.lineTo(x + w * 0.34, y);
      ctx.bezierCurveTo(x + w * 0.36, y + s * 0.25, x + w * 0.28, y + s, x + w * 0.5, y + s);
      ctx.bezierCurveTo(x + w * 0.72, y + s, x + w * 0.64, y + s * 0.25, x + w * 0.66, y);
      ctx.lineTo(x + w, y);
    }

    // Right edge (top -> bottom)
    if (rightTab === 0) {
      ctx.lineTo(x + w, y + h);
    } else {
      const s = rightTab * tabSize;
      ctx.lineTo(x + w, y + h * 0.34);
      ctx.bezierCurveTo(x + w + s * 0.25, y + h * 0.36, x + w + s, y + h * 0.28, x + w + s, y + h * 0.5);
      ctx.bezierCurveTo(x + w + s, y + h * 0.72, x + w + s * 0.25, y + h * 0.64, x + w, y + h * 0.66);
      ctx.lineTo(x + w, y + h);
    }

    // Bottom edge (right -> left)
    if (bottomTab === 0) {
      ctx.lineTo(x, y + h);
    } else {
      const s = bottomTab * tabSize;
      ctx.lineTo(x + w * 0.66, y + h);
      ctx.bezierCurveTo(x + w * 0.64, y + h + s * 0.25, x + w * 0.72, y + h + s, x + w * 0.5, y + h + s);
      ctx.bezierCurveTo(x + w * 0.28, y + h + s, x + w * 0.36, y + h + s * 0.25, x + w * 0.34, y + h);
      ctx.lineTo(x, y + h);
    }

    // Left edge (bottom -> top)
    if (leftTab === 0) {
      ctx.lineTo(x, y);
    } else {
      const s = -leftTab * tabSize;
      ctx.lineTo(x, y + h * 0.66);
      ctx.bezierCurveTo(x + s * 0.25, y + h * 0.64, x + s, y + h * 0.72, x + s, y + h * 0.5);
      ctx.bezierCurveTo(x + s, y + h * 0.28, x + s * 0.25, y + h * 0.36, x, y + h * 0.34);
      ctx.lineTo(x, y);
    }

    ctx.closePath();
  }

  function createPuzzleEngine(options) {
    const canvas = options.canvas;
    const ctx = canvas.getContext('2d');
    const onStateChange = options.onStateChange || (() => {});
    const onDiscountRevealStart = options.onDiscountRevealStart || (() => {});
    const onDiscountTick = options.onDiscountTick || (() => {});
    const onDiscountSettled = options.onDiscountSettled || (() => {});

    const masterCanvas = document.createElement('canvas');
    masterCanvas.width = 720;
    masterCanvas.height = 720;

    let gridSize = 3; // 3x3 default (configurable: 2, 3, 4)
    let designId = Art.getRandomDesignId();
    let currentDesign = Art.getDesign(designId);

    let pieces = []; // each piece: { id, homeRow, homeCol, curRow, curCol, locked, tabs, lockFlash, animFromX, animFromY, animT }
    let solved = false;
    let moves = 0;
    let startTime = 0;
    let elapsedSec = 0;
    let peekAlpha = 0;
    let peekActive = false;
    let shineProgress = -1; // 0..1 golden light sweep on completion
    let hintPair = null; // { pieceId, targetSlotIndex, expireAt }
    let sparks = [];

    let selectedPieceId = null;
    let dragInfo = null; // { piece, startX, startY, curX, curY, pointerId, moved }
    let hoveredSlot = null;

    let viewSize = 320;
    let dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    let active = true;
    let reelTimer = null;

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;
      viewSize = Math.max(180, Math.min(rect.width, rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(viewSize * dpr);
      canvas.height = Math.round(viewSize * dpr);
    }

    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      new ResizeObserver(() => {
        if (active) resize();
      }).observe(canvas.parentElement);
    }

    function getBoardMetrics() {
      const margin = viewSize * 0.055;
      const boardSize = viewSize - margin * 2;
      const cell = boardSize / gridSize;
      return { margin, boardSize, cell };
    }

    function generateTabs(n) {
      // hEdges[r][c]: edge between (r-1,c) and (r,c), r=1..n-1
      // vEdges[r][c]: edge between (r,c-1) and (r,c), c=1..n-1
      const hEdges = [];
      for (let r = 0; r <= n; r++) {
        hEdges[r] = [];
        for (let c = 0; c < n; c++) {
          hEdges[r][c] = (r === 0 || r === n) ? 0 : (Math.random() < 0.5 ? 1 : -1);
        }
      }
      const vEdges = [];
      for (let r = 0; r < n; r++) {
        vEdges[r] = [];
        for (let c = 0; c <= n; c++) {
          vEdges[r][c] = (c === 0 || c === n) ? 0 : (Math.random() < 0.5 ? 1 : -1);
        }
      }
      return { hEdges, vEdges };
    }

    function spawnSparks(cx, cy, count = 14) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 28 + Math.random() * 95;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 22,
          life: 1,
          r: 1.8 + Math.random() * 2.6
        });
      }
    }

    function startPuzzle(newDesignId = null, newGridSize = null) {
      if (reelTimer) {
        clearTimeout(reelTimer);
        reelTimer = null;
      }
      if (newGridSize) gridSize = newGridSize;
      designId = newDesignId || Art.getRandomDesignId(designId);
      currentDesign = Art.renderDesignToCanvas(masterCanvas, designId);

      const n = gridSize;
      const { hEdges, vEdges } = generateTabs(n);
      const total = n * n;

      // Create shuffled derangement so no puzzle starts already solved (and max 1 lucky piece locked at start)
      const slots = Array.from({ length: total }, (_, i) => i);
      let attempts = 0;
      do {
        for (let i = slots.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [slots[i], slots[j]] = [slots[j], slots[i]];
        }
        attempts++;
      } while (attempts < 25 && slots.filter((s, idx) => s === idx).length > (n === 2 ? 0 : 1));

      pieces = [];
      for (let i = 0; i < total; i++) {
        const homeRow = Math.floor(i / n);
        const homeCol = i % n;
        const slotIdx = slots[i];
        const curRow = Math.floor(slotIdx / n);
        const curCol = slotIdx % n;

        const topTab = hEdges[homeRow][homeCol] === 0 ? 0 : -hEdges[homeRow][homeCol];
        const bottomTab = hEdges[homeRow + 1][homeCol];
        const leftTab = vEdges[homeRow][homeCol] === 0 ? 0 : -vEdges[homeRow][homeCol];
        const rightTab = vEdges[homeRow][homeCol + 1];

        const isHome = homeRow === curRow && homeCol === curCol;
        pieces.push({
          id: i,
          homeRow,
          homeCol,
          curRow,
          curCol,
          locked: isHome,
          tabs: { top: topTab, right: rightTab, bottom: bottomTab, left: leftTab },
          lockFlash: 0,
          animFromX: null,
          animFromY: null,
          animT: 1
        });
      }

      solved = false;
      moves = 0;
      startTime = performance.now();
      elapsedSec = 0;
      selectedPieceId = null;
      dragInfo = null;
      hoveredSlot = null;
      hintPair = null;
      shineProgress = -1;
      peekActive = false;

      emitState();
    }

    function emitState() {
      const lockedCount = pieces.filter(p => p.locked).length;
      onStateChange({
        design: currentDesign,
        gridSize,
        totalPieces: pieces.length,
        lockedCount,
        moves,
        elapsedSec,
        solved
      });
    }

    function getPieceAtSlot(r, c) {
      return pieces.find(p => p.curRow === r && p.curCol === c) || null;
    }

    function pointToSlot(px, py) {
      const { margin, cell } = getBoardMetrics();
      const col = Math.floor((px - margin) / cell);
      const row = Math.floor((py - margin) / cell);
      if (row < 0 || row >= gridSize || col < 0 || col >= gridSize) return null;
      return { row, col };
    }

    function swapPieces(pA, pB, animateA = true) {
      if (!pA || !pB || pA.id === pB.id || pA.locked || pB.locked) return;
      const { margin, cell } = getBoardMetrics();

      const oldARow = pA.curRow;
      const oldACol = pA.curCol;
      const oldBRow = pB.curRow;
      const oldBCol = pB.curCol;

      if (animateA) {
        pA.animFromX = margin + oldACol * cell;
        pA.animFromY = margin + oldARow * cell;
        pA.animT = 0;
      }
      pB.animFromX = margin + oldBCol * cell;
      pB.animFromY = margin + oldBRow * cell;
      pB.animT = 0;

      pA.curRow = oldBRow;
      pA.curCol = oldBCol;
      pB.curRow = oldARow;
      pB.curCol = oldACol;

      moves++;
      hintPair = null;
      selectedPieceId = null;

      let newlyLocked = 0;
      [pA, pB].forEach(p => {
        if (p.curRow === p.homeRow && p.curCol === p.homeCol) {
          p.locked = true;
          p.lockFlash = 1.0;
          newlyLocked++;
          spawnSparks(margin + (p.curCol + 0.5) * cell, margin + (p.curRow + 0.5) * cell, 12);
        }
      });

      if (newlyLocked > 0) {
        Core.playPieceLock();
      } else {
        Core.playPieceSwap();
      }

      checkSolved();
      emitState();
    }

    function checkSolved() {
      if (solved) return;
      if (pieces.every(p => p.locked)) {
        solved = true;
        elapsedSec = Math.max(1, Math.round((performance.now() - startTime) / 1000));
        shineProgress = 0;
        spawnSparks(viewSize * 0.5, viewSize * 0.5, 36);
        startRandomDiscountReveal();
      }
    }

    function startRandomDiscountReveal() {
      // Uniform random discount from 1% to 10%
      const finalDiscount = Math.floor(Math.random() * 10) + 1;
      const randSuffix = Math.floor(100 + Math.random() * 900);
      const code = `CHRM-P${finalDiscount}${randSuffix}`;

      onDiscountRevealStart({
        design: currentDesign,
        moves,
        elapsedSec
      });

      // Exciting brass odometer spin settling on finalDiscount (1..10)
      const totalSteps = 18;
      let step = 0;
      let currentDisplay = Math.floor(Math.random() * 10) + 1;

      function nextSpin() {
        step++;
        if (step < totalSteps) {
          currentDisplay = (currentDisplay % 10) + 1;
          Core.playReelTick();
          onDiscountTick(currentDisplay);
          const delay = 52 + Math.pow(step / totalSteps, 2.2) * 195;
          reelTimer = setTimeout(nextSpin, delay);
        } else {
          Core.playRevealChime(finalDiscount >= 6);
          onDiscountSettled({
            discount: finalDiscount,
            code,
            design: currentDesign,
            moves,
            elapsedSec
          });
        }
      }
      reelTimer = setTimeout(nextSpin, 220);
    }

    function triggerHint() {
      if (solved) return;
      const misplaced = pieces.filter(p => !p.locked);
      if (misplaced.length === 0) return;
      const chosen = misplaced[Math.floor(Math.random() * misplaced.length)];
      hintPair = {
        pieceId: chosen.id,
        targetRow: chosen.homeRow,
        targetCol: chosen.homeCol,
        expireAt: performance.now() + 2600
      };
      Core.playPiecePickup();
    }

    function setPeek(isOn) {
      peekActive = Boolean(isOn);
    }

    // Pointer Events (Drag & Drop + Tap-to-Swap)
    function getLocalPos(e) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = rect.width > 0 ? viewSize / rect.width : 1;
      const scaleY = rect.height > 0 ? viewSize / rect.height : 1;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
      };
    }

    canvas.addEventListener('pointerdown', e => {
      if (solved || !active) return;
      Core.ensureAudio();
      const pt = getLocalPos(e);
      const slot = pointToSlot(pt.x, pt.y);
      if (!slot) return;

      const piece = getPieceAtSlot(slot.row, slot.col);
      if (!piece || piece.locked) return;

      canvas.setPointerCapture(e.pointerId);
      dragInfo = {
        piece,
        startX: pt.x,
        startY: pt.y,
        curX: pt.x,
        curY: pt.y,
        pointerId: e.pointerId,
        moved: false
      };
      hoveredSlot = slot;
      Core.playPiecePickup();
    });

    canvas.addEventListener('pointermove', e => {
      if (!dragInfo || e.pointerId !== dragInfo.pointerId) return;
      const pt = getLocalPos(e);
      dragInfo.curX = pt.x;
      dragInfo.curY = pt.y;
      if (Math.hypot(pt.x - dragInfo.startX, pt.y - dragInfo.startY) > 10) {
        dragInfo.moved = true;
      }
      hoveredSlot = pointToSlot(pt.x, pt.y);
    });

    function endPointer(e) {
      if (!dragInfo || e.pointerId !== dragInfo.pointerId) return;
      const info = dragInfo;
      dragInfo = null;
      hoveredSlot = null;

      const pt = getLocalPos(e);
      const targetSlot = pointToSlot(pt.x, pt.y);

      if (info.moved) {
        if (targetSlot) {
          const targetPiece = getPieceAtSlot(targetSlot.row, targetSlot.col);
          if (targetPiece && !targetPiece.locked && targetPiece.id !== info.piece.id) {
            swapPieces(info.piece, targetPiece, false);
            return;
          }
        }
        // Snap smoothly back if dropped on self or locked slot
        const { margin, cell } = getBoardMetrics();
        info.piece.animFromX = margin + info.piece.curCol * cell + (info.curX - info.startX);
        info.piece.animFromY = margin + info.piece.curRow * cell + (info.curY - info.startY);
        info.piece.animT = 0;
        Core.playPieceSwap();
      } else {
        // Tap-to-swap mode
        if (selectedPieceId === null) {
          selectedPieceId = info.piece.id;
        } else if (selectedPieceId === info.piece.id) {
          selectedPieceId = null;
        } else {
          const prev = pieces.find(p => p.id === selectedPieceId);
          if (prev && !prev.locked) {
            swapPieces(prev, info.piece, true);
          } else {
            selectedPieceId = info.piece.id;
          }
        }
      }
    }

    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', () => {
      dragInfo = null;
      hoveredSlot = null;
    });

    // =========================================================================
    // Rendering Loop (Beveled Laser-Cut Leather Jigsaw Pieces + Effects)
    // =========================================================================
    function drawPiece(piece, drawX, drawY, cell, boardSize, isElevated, isSelected) {
      const srcScale = boardSize / masterCanvas.width;
      const drawW = masterCanvas.width * srcScale;

      ctx.save();
      if (isElevated) {
        const cx = drawX + cell * 0.5;
        const cy = drawY + cell * 0.5;
        ctx.translate(cx, cy);
        ctx.scale(1.06, 1.06);
        ctx.translate(-cx, -cy);
        ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
        ctx.shadowBlur = 22;
        ctx.shadowOffsetY = 12;
      } else if (!piece.locked) {
        ctx.shadowColor = 'rgba(0, 0, 0, 0.52)';
        ctx.shadowBlur = 7;
        ctx.shadowOffsetY = 3;
      }

      buildJigsawPath(
        ctx,
        drawX,
        drawY,
        cell,
        cell,
        piece.tabs.top,
        piece.tabs.right,
        piece.tabs.bottom,
        piece.tabs.left
      );

      // Fill base leather tone so drop shadow casts accurately
      ctx.fillStyle = '#2A140B';
      ctx.fill();

      ctx.save();
      ctx.clip();
      ctx.shadowColor = 'transparent';

      // Draw exact slice of master artwork shifted to align home piece with drawX, drawY
      const imgOffsetX = drawX - piece.homeCol * cell;
      const imgOffsetY = drawY - piece.homeRow * cell;
      ctx.drawImage(masterCanvas, imgOffsetX, imgOffsetY, drawW, drawW);

      // Subtle tactile inner bevel shading on pieces (fades away once solved)
      if (!solved) {
        const bevelGrad = ctx.createLinearGradient(drawX, drawY, drawX + cell, drawY + cell);
        bevelGrad.addColorStop(0, 'rgba(255, 232, 186, 0.14)');
        bevelGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0)');
        bevelGrad.addColorStop(1, 'rgba(0, 0, 0, 0.22)');
        ctx.fillStyle = bevelGrad;
        ctx.fillRect(drawX - cell * 0.3, drawY - cell * 0.3, cell * 1.6, cell * 1.6);
      }

      // Golden lock flash burst when piece snaps into place
      if (piece.lockFlash > 0.01) {
        ctx.fillStyle = `rgba(255, 224, 140, ${(piece.lockFlash * 0.42).toFixed(3)})`;
        ctx.fillRect(drawX - cell * 0.3, drawY - cell * 0.3, cell * 1.6, cell * 1.6);
      }
      ctx.restore();

      // Cut Leather Edge Stroke
      ctx.shadowColor = 'transparent';
      if (!solved) {
        buildJigsawPath(
          ctx,
          drawX,
          drawY,
          cell,
          cell,
          piece.tabs.top,
          piece.tabs.right,
          piece.tabs.bottom,
          piece.tabs.left
        );
        if (isElevated || isSelected) {
          ctx.strokeStyle = '#FCE09B';
          ctx.lineWidth = 2.6;
        } else if (piece.locked) {
          ctx.strokeStyle = 'rgba(230, 188, 114, 0.24)';
          ctx.lineWidth = 1.0;
        } else {
          ctx.strokeStyle = 'rgba(14, 6, 2, 0.85)';
          ctx.lineWidth = 2.0;
        }
        ctx.stroke();

        // Subtle top-left highlight catch on unlocked pieces
        if (!piece.locked && !isElevated && !isSelected) {
          ctx.strokeStyle = 'rgba(248, 214, 152, 0.24)';
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      ctx.restore();
    }

    let lastTime = performance.now();

    function render(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!active) {
        requestAnimationFrame(render);
        return;
      }

      const { margin, boardSize, cell } = getBoardMetrics();

      // Animate piece swaps, lock flashes, peek, shine & sparks
      for (const p of pieces) {
        if (p.animT < 1) {
          p.animT = Math.min(1, p.animT + dt * 6.8);
        }
        if (p.lockFlash > 0) {
          p.lockFlash = Math.max(0, p.lockFlash - dt * 2.2);
        }
      }

      const targetPeek = peekActive ? 1 : 0;
      peekAlpha += (targetPeek - peekAlpha) * Math.min(1, dt * 11);

      if (shineProgress >= 0 && shineProgress < 1.2) {
        shineProgress += dt * 1.15;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewSize, viewSize);

      // Recessed stitched board guide grid
      ctx.save();
      ctx.fillStyle = 'rgba(10, 4, 2, 0.52)';
      ctx.fillRect(margin, margin, boardSize, boardSize);
      ctx.strokeStyle = 'rgba(222, 178, 110, 0.16)';
      ctx.lineWidth = 1;
      for (let i = 1; i < gridSize; i++) {
        ctx.beginPath();
        ctx.moveTo(margin + i * cell, margin);
        ctx.lineTo(margin + i * cell, margin + boardSize);
        ctx.moveTo(margin, margin + i * cell);
        ctx.lineTo(margin + boardSize, margin + i * cell);
        ctx.stroke();
      }
      ctx.restore();

      if (solved) {
        // Seamless completed artwork!
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.6)';
        ctx.shadowBlur = 16;
        ctx.drawImage(masterCanvas, margin, margin, boardSize, boardSize);
        ctx.restore();

        // Diagonal 24k Gold Light Sweep
        if (shineProgress >= 0 && shineProgress < 1.15) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(margin, margin, boardSize, boardSize);
          ctx.clip();
          const sx = margin - boardSize * 0.4 + shineProgress * boardSize * 1.8;
          const sheen = ctx.createLinearGradient(sx - 60, margin, sx + 60, margin + boardSize);
          sheen.addColorStop(0, 'rgba(255, 240, 185, 0)');
          sheen.addColorStop(0.5, 'rgba(255, 236, 172, 0.46)');
          sheen.addColorStop(1, 'rgba(255, 240, 185, 0)');
          ctx.fillStyle = sheen;
          ctx.fillRect(margin, margin, boardSize, boardSize);
          ctx.restore();
        }
      } else {
        // Layer 1: Locked pieces seated neatly in the leather tray
        for (const p of pieces) {
          if (!p.locked) continue;
          const px = margin + p.curCol * cell;
          const py = margin + p.curRow * cell;
          drawPiece(p, px, py, cell, boardSize, false, false);
        }

        // Layer 2: Unlocked stationary / animating pieces (excluding currently dragged)
        const draggedId = dragInfo && dragInfo.moved ? dragInfo.piece.id : -1;
        for (const p of pieces) {
          if (p.locked || p.id === draggedId) continue;
          let px = margin + p.curCol * cell;
          let py = margin + p.curRow * cell;
          if (p.animT < 1 && p.animFromX !== null) {
            const ease = 1 - Math.pow(1 - p.animT, 3);
            px = p.animFromX + (px - p.animFromX) * ease;
            py = p.animFromY + (py - p.animFromY) * ease;
          }
          drawPiece(p, px, py, cell, boardSize, false, p.id === selectedPieceId);
        }

        // Drop target highlight while dragging
        if (dragInfo && dragInfo.moved && hoveredSlot) {
          const targetPiece = getPieceAtSlot(hoveredSlot.row, hoveredSlot.col);
          if (targetPiece && !targetPiece.locked && targetPiece.id !== dragInfo.piece.id) {
            ctx.save();
            ctx.strokeStyle = 'rgba(252, 224, 155, 0.85)';
            ctx.lineWidth = 2.6;
            ctx.setLineDash([6, 5]);
            ctx.strokeRect(
              margin + hoveredSlot.col * cell + 3,
              margin + hoveredSlot.row * cell + 3,
              cell - 6,
              cell - 6
            );
            ctx.restore();
          }
        }

        // Layer 3: Smart Hint Pulse Overlay
        if (hintPair && now < hintPair.expireAt) {
          const pulse = 0.5 + 0.5 * Math.sin(now * 0.012);
          const hp = pieces.find(p => p.id === hintPair.pieceId);
          if (hp && !hp.locked) {
            ctx.save();
            ctx.strokeStyle = `rgba(255, 226, 138, ${(0.45 + pulse * 0.5).toFixed(2)})`;
            ctx.lineWidth = 3.2;
            ctx.strokeRect(margin + hp.curCol * cell + 4, margin + hp.curRow * cell + 4, cell - 8, cell - 8);
            ctx.setLineDash([7, 5]);
            ctx.strokeStyle = `rgba(98, 232, 218, ${(0.5 + pulse * 0.45).toFixed(2)})`;
            ctx.strokeRect(margin + hintPair.targetCol * cell + 4, margin + hintPair.targetRow * cell + 4, cell - 8, cell - 8);
            ctx.restore();
          }
        }

        // Layer 4: Currently dragged piece floating above with 3D shadow
        if (dragInfo && dragInfo.moved) {
          const p = dragInfo.piece;
          const baseX = margin + p.curCol * cell;
          const baseY = margin + p.curRow * cell;
          const dx = dragInfo.curX - dragInfo.startX;
          const dy = dragInfo.curY - dragInfo.startY;
          drawPiece(p, baseX + dx, baseY + dy, cell, boardSize, true, true);
        }

        // Peek full image overlay
        if (peekAlpha > 0.01) {
          ctx.save();
          ctx.globalAlpha = peekAlpha * 0.94;
          ctx.drawImage(masterCanvas, margin, margin, boardSize, boardSize);
          ctx.restore();
        }
      }

      // Celebratory gold sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 120 * dt;
        sp.life -= dt * 1.45;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 228, 146, ${sp.life.toFixed(2)})`;
        ctx.fill();
      }

      requestAnimationFrame(render);
    }

    resize();
    startPuzzle();
    requestAnimationFrame(render);

    return {
      resize,
      startPuzzle,
      triggerHint,
      setPeek,
      setGridSize(n) {
        if (n !== gridSize) startPuzzle(designId, n);
      },
      getGridSize() { return gridSize; },
      getDesignId() { return designId; },
      setActive(isActive) {
        active = Boolean(isActive);
        if (active) {
          resize();
          requestAnimationFrame(() => resize());
        }
      }
    };
  }

  window.LeatherPuzzleEngine = { createPuzzleEngine };
})();
