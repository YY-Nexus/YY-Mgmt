const sharp = require('sharp');

// 假设当前目录下有一张名为 test.jpg 的图片
sharp('test.jpg')
  .resize(200, 200)
  .toFile('resized.jpg')
  .then(() => {
    console.log('图片调整大小成功');
  })
  .catch((err) => {
    console.error('图片处理出错:', err);
  });