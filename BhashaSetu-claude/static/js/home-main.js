size();build();requestAnimationFrame(draw);
Promise.all([document.fonts.load("700 150px 'Noto Sans Telugu'",'అ'),document.fonts.load("700 150px 'Noto Sans Devanagari'",'अ')]).then(build,()=>{});
