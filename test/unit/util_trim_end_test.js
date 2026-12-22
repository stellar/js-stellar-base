import { trimEnd } from '../../src/util/util';

describe('util.trimEnd', function () {
  it('trims repeated single characters and preserves number type', function () {
    expect(trimEnd('1.500', '0')).to.eql('1.5');
    expect(trimEnd(1200, '0')).to.eql(12);
  });

  it('trims multi-character suffixes cleanly', function () {
    expect(trimEnd('foo----', '--')).to.eql('foo');
    expect(trimEnd('foo--', '--')).to.eql('foo');
  });

  it('returns input unchanged without hanging when char is empty', function () {
    expect(trimEnd('abc', '')).to.eql('abc');
  });
});
