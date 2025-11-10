function addSuccessPercent(olympicRepresentation) {
  return olympicRepresentation.map(item => {
    const percent = item.athletes > 0 
      ? ((item.medals / item.athletes) * 100).toFixed(1)
      : '0';
    return {
      ...item,
      percentOfSuccess: `${percent}%`
    };
  });
}

module.exports = addSuccessPercent;