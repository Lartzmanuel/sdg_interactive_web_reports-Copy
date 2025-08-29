// // src/utils/sdgCharts.js
// export function loadCharts(ids) {
//   ids.forEach(id => {
//     const container = document.getElementById(id);
//     if (!container) return;
//     const filename = container.dataset.filename;
//     fetch(`/charts/${filename}.svg`)
//       .then(res => res.text())
//       .then(svg => {
//         container.innerHTML = svg;
//         attachTooltip(container);
//       });
//   });
// }

// function attachTooltip(container) {
//   const tooltip = document.getElementById('tooltip');
//   if (!tooltip || !container) return;

//   container.querySelectorAll('path[data-tooltip], rect[data-tooltip]').forEach(el => {
//     el.addEventListener('mouseenter', e => {
//       tooltip.innerHTML = e.target.dataset.tooltip;
//       tooltip.style.display = 'block';
//     });
//     el.addEventListener('mousemove', e => {
//       tooltip.style.left = `${e.pageX + 15}px`;
//       tooltip.style.top = `${e.pageY + 15}px`;
//     });
//     el.addEventListener('mouseleave', () => {
//       tooltip.style.display = 'none';
//     });
//   });
// }


// src/utils/sdgCharts.js
// export function loadCharts(ids) {
//   ids.forEach(id => {
//     const container = document.getElementById(id);
//     if (!container) return;
//     const filename = container.dataset.filename;

//     fetch(`/charts/${filename}.svg`)
//       .then(res => res.text())
//       .then(svg => {
//         const parser = new DOMParser();
//         const doc = parser.parseFromString(svg, 'image/svg+xml');
//         const svgEl = doc.querySelector('svg');

//         if (svgEl) {
//           // Remove hardcoded width and height
//           svgEl.removeAttribute('width');
//           svgEl.removeAttribute('height');

//           // Add responsive styles
//           svgEl.setAttribute('class', 'w-full h-auto max-w-full');

//           // Set viewBox if not present
//           if (!svgEl.hasAttribute('viewBox')) {
//             const bbox = svgEl.getBBox();
//             svgEl.setAttribute('viewBox', `0 0 ${bbox.width} ${bbox.height}`);
//           }

//           // Ensure overflow is visible
//           svgEl.style.overflow = 'visible';

//           // Clear container and inject updated SVG
//           container.innerHTML = '';
//           container.appendChild(svgEl);

//           attachTooltip(container);
//         }
//       });
//   });
// }

// function attachTooltip(container) {
//   const tooltip = document.getElementById('tooltip');
//   if (!tooltip || !container) return;

//   container.querySelectorAll('path[data-tooltip], rect[data-tooltip]').forEach(el => {
//     el.addEventListener('mouseenter', e => {
//       tooltip.innerHTML = e.target.dataset.tooltip;
//       tooltip.style.display = 'block';
//     });
//     el.addEventListener('mousemove', e => {
//       tooltip.style.left = `${e.pageX + 15}px`;
//       tooltip.style.top = `${e.pageY + 15}px`;
//     });
//     el.addEventListener('mouseleave', () => {
//       tooltip.style.display = 'none';
//     });
//   });
// }


// export function loadCharts(ids) {
//   ids.forEach(id => {
//     const container = document.getElementById(id);
//     if (!container) return;
//     const filename = container.dataset.filename;

//     fetch(`/charts/${filename}.svg`)
//       .then(res => res.text())
//       .then(svgText => {
//         const parser = new DOMParser();
//         const doc = parser.parseFromString(svgText, 'image/svg+xml');
//         const svgEl = doc.querySelector('svg');

//         if (svgEl) {
//           // Remove width and height
//           svgEl.removeAttribute('width');
//           svgEl.removeAttribute('height');

//           // Set Tailwind-friendly responsive class
//           svgEl.setAttribute('class', 'w-full h-auto max-w-full');

//           // Fix viewBox if it's invalid or missing
//           const vb = svgEl.getAttribute('viewBox');
//           if (!vb || vb === '0 0 0 0') {
//             // Try to infer from width/height if available
//             const width = svgEl.getAttribute('width') || 1455;
//             const height = svgEl.getAttribute('height') || 967;
//             svgEl.setAttribute('viewBox', `0 0 ${width} ${height}`);
//           }

//           // Make sure it's not clipped
//           svgEl.style.overflow = 'visible';

//           // Replace inner HTML
//           container.innerHTML = '';
//           container.appendChild(svgEl);

//           attachTooltip(container);
//         }
//       });
//   });
// }

// import { sdgDataBank } from '../data/sdgDataBank';
import { sdgDataBank } from '../data/sdgDataBank';

export function loadCharts(chartIds) {
    // console.log(chartIds)
  const tooltip = document.getElementById('tooltip');
  if (!tooltip) {
    console.warn('⚠️ Tooltip element with id="tooltip" is missing in DOM.');
    return;
  }

  chartIds.forEach(id => {
    const container = document.getElementById(id);
    if (!container) return;
    const filename = container.dataset.filename || container.id;

    fetch(`/charts/${filename}.svg?v=${Date.now()}`)
      .then(res => {
        if (!res.ok) throw new Error(`❌ Failed to load ${filename}.svg`);
        return res.text();
      })
      .then(svgText => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(svgText, 'image/svg+xml');
        const svgEl = doc.querySelector('svg');

        if (svgEl) {
          svgEl.removeAttribute('width');
          svgEl.removeAttribute('height');
          svgEl.setAttribute('class', 'w-full h-auto max-w-full');
        //   svgEl.setAttribute('class','w-full; h-[500px]; max-w-full');
          svgEl.style.overflow = 'visible';

            const isPie = filename.includes('P');
            const fallbackViewBox = isPie ? '0 0 1455 970' : '0 0 1400 600';
            // const fallbackViewBox = isPie ? '0 0 1455 970' : '0 0 1549 971';
            // const fallbackViewBox = `${svgEl.getAttribute('width')} ${svgEl.getAttribute('height')}` || '0 0 1549 971';

          const vb = svgEl.getAttribute('viewBox');
          if (!vb || vb === '0 0 0 0') {
            svgEl.setAttribute('viewBox', fallbackViewBox);
          }

          container.innerHTML = '';
          container.appendChild(svgEl);

          applyChartInteractivity(container, filename, tooltip);
         }else {
            console.warn(`⚠️ No <svg> element found in ${filename}.svg`);
        }
      })
      .catch(err => console.error(err.message));
  });
}

function parseChartMeta(filename) {
  const match = filename.match(/^G(\d+)(P\d?|B\d?)$/);
  if (!match) return null;

  const goal = match[1];
  const typeCode = match[2];
  const chartType = typeCode.startsWith('P') ? 'Pie' : 'Bar';
  const indexCode = typeCode.length > 1 ? parseInt(typeCode.slice(1)) : 0;

  let scope = 'National';
  let index = 0;

  if (indexCode >= 1 && indexCode <= 3) {
    scope = 'Regional';
    index = indexCode - 1;
  } else if (indexCode >= 4 && indexCode <= 6) {
    scope = 'District';
    index = indexCode - 4;
  }

  return { goal, chartType, scope, index };
}

function applyChartInteractivity(container, filename, tooltip) {
  const meta = parseChartMeta(filename);
  if (!meta) return;

  const { goal, chartType, scope, index } = meta;
  const svg = container.querySelector('svg');
  if (!svg) return;

  const sdgColours = {
    "1": [229, 35, 39], "2": [221, 167, 58], "3": [76, 161, 72], "4": [197, 25, 45],
    "5": [239, 64, 54], "6": [41, 170, 225], "7": [252, 194, 10], "8": [167, 28, 49],
    "9": [253, 105, 37], "10": [221, 25, 106], "11": [255, 149, 14], "12": [191, 139, 46],
    "13": [64, 126, 63], "14": [36, 130, 189], "15": [92, 170, 55], "16": [0, 104, 157], "17": [23, 66, 131]
  };

  const fundShades = {
    1: 'Consolidated Fund',
    0.85: 'Consolidated Other Funds',
    0.7: 'Development Partners',
    0.55: 'Statutory Fund'
  };

  const rgbToFundSource = {};
  for (const [goalId, baseRGB] of Object.entries(sdgColours)) {
    for (const [shadeStr, label] of Object.entries(fundShades)) {
      const shadedRGB = baseRGB.map(c => Math.round(c * parseFloat(shadeStr)));
      rgbToFundSource[shadedRGB.join(',')] = label;
    }
  }

  function hexToRgb(hex) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const bigint = parseInt(hex, 16);
    return [bigint >> 16 & 255, bigint >> 8 & 255, bigint & 255];
  }

  function getFundSourceFromFill(fillHex) {
    const rgb = hexToRgb(fillHex);
    const key = rgb.join(',');
    if (rgbToFundSource[key]) return rgbToFundSource[key];

    // Fallback to closest match
    let bestMatch = null, minDist = Infinity;
    for (const [refKey, label] of Object.entries(rgbToFundSource)) {
      const refRGB = refKey.split(',').map(Number);
      const dist = Math.sqrt(
        (rgb[0] - refRGB[0]) ** 2 +
        (rgb[1] - refRGB[1]) ** 2 +
        (rgb[2] - refRGB[2]) ** 2
      );
      if (dist < minDist) {
        minDist = dist;
        bestMatch = label;
      }
    }
    return bestMatch || 'Unknown Fund Source';
  }

  const labelTexts = Array.from(svg.querySelectorAll('text')).map(text => ({
    text: text.textContent.trim(),
    x: parseFloat(text.getAttribute('x')) || 0,
    y: parseFloat(text.getAttribute('y')) || 0
  }));

  svg.querySelectorAll('path, rect').forEach(seg => {
    const fill = seg.getAttribute('fill');
    if (!fill || fill.toUpperCase() === '#FFFFFF' || fill.toUpperCase() === 'NONE') return;

    const fundName = getFundSourceFromFill(fill);
    let value = null;

    if (chartType === 'Pie') {
      const pieData = sdgDataBank[goal]?.[scope]?.Pie?.[index];
      value = pieData?.[fundName];
    }

    if (chartType === 'Bar') {
      const bbox = seg.getBBox();
      const cx = bbox.x + bbox.width / 2;
      const cy = bbox.y + bbox.height / 2;
      let closestLabel = null;
      let minDist = Infinity;

      labelTexts.forEach(label => {
        const dx = label.x - cx;
        const dy = label.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < minDist && /^1\.\w+|1[a-b]$/.test(label.text)) {
          minDist = dist;
          closestLabel = label.text;
        }
      });

      const barData = sdgDataBank[goal]?.[scope]?.Bar?.[index]?.[closestLabel];
      value = barData?.[fundName];
      console.log('Bar Chart Data Lookup:', {
        goal,
        scope,
        index,
        closestLabel,
        // fullPath: sdgDataBank[goal]?.[scope]?.Bar?.[index],
        fullPath: sdgDataBank[goal]?.[scope]?.Bar?.[index]?.[closestLabel]
      })
    }

    const pieTotal = chartType === 'Pie'
      ? Object.values(sdgDataBank[goal]?.[scope]?.Pie?.[index] || {}).reduce((a, b) => a + b, 0)
      : null;

    const percent = chartType === 'Pie' && value && pieTotal
      ? ((value / pieTotal) * 100).toFixed(1)
      : null;

    seg.addEventListener('mouseenter', () => {
      seg.style.transition = 'transform 0.3s';
      seg.style.transform = 'scale(1.03)';
      seg.style.transformOrigin = 'center';
    });

    seg.addEventListener('mouseleave', () => {
      seg.style.transform = 'scale(1)';
      tooltip.style.display = 'none';
    });

    seg.addEventListener('mousemove', e => {
      tooltip.style.display = 'block';
      tooltip.style.top = `${e.pageY + 10}px`;
      tooltip.style.left = `${e.pageX + 10}px`;

      let valueText = '';
      if (chartType === 'Pie' && percent) {
        valueText = `${percent}% of Total Budget`;
      } else if (chartType === 'Bar' && value != null) {
        valueText = `Approved Budget: ${value.toLocaleString()}`;
      } else {
        valueText = 'Value not found';
      }

      tooltip.innerHTML = `<strong>${fundName}</strong><br>${valueText}`;
    });
  });
}

