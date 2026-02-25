function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6Z2V0MGKtvs":
        Script1();
        break;
      case "5gMpSQerdHJ":
        Script2();
        break;
      case "6bO7lsH6CWU":
        Script3();
        break;
      case "6TzHYlKQGCy":
        Script4();
        break;
      case "5u0Xu9RDlwR":
        Script5();
        break;
      case "6O0Ad8ieALi":
        Script6();
        break;
      case "6JqsWBKAWor":
        Script7();
        break;
      case "6aj28VegJJr":
        Script8();
        break;
      case "6G12m8h16eW":
        Script9();
        break;
      case "5h23zixbXBZ":
        Script10();
        break;
      case "5V2Q32rr8DM":
        Script11();
        break;
      case "6KHUZodAfZ3":
        Script12();
        break;
      case "6pdYbdaSQ4W":
        Script13();
        break;
      case "5t42pvvspUz":
        Script14();
        break;
      case "5k1bl6s2AnQ":
        Script15();
        break;
      case "5bS1tYq3TD8":
        Script16();
        break;
      case "64LdRKHMVA6":
        Script17();
        break;
      case "6G2UTzLe4MF":
        Script18();
        break;
      case "65eh80X2G8W":
        Script19();
        break;
      case "6mOoPnJpyae":
        Script20();
        break;
      case "5gy8lIri58N":
        Script21();
        break;
      case "6RwtJOC0MiR":
        Script22();
        break;
      case "5s4l9gB2cFL":
        Script23();
        break;
      case "6PGXi218WPE":
        Script24();
        break;
      case "5yQ6ez3j3hJ":
        Script25();
        break;
      case "6C2wSN1xpvB":
        Script26();
        break;
      case "5nleVI348Wu":
        Script27();
        break;
      case "5zEvidyUgxY":
        Script28();
        break;
      case "6QFsvSpZB6g":
        Script29();
        break;
      case "67t9sj3uhAn":
        Script30();
        break;
      case "5ns62zzWV3u":
        Script31();
        break;
      case "6GAGTeKbeAV":
        Script32();
        break;
      case "67WnI3Jr3iW":
        Script33();
        break;
      case "6axZUTuGHD1":
        Script34();
        break;
      case "5gKgr8gPC6X":
        Script35();
        break;
      case "6eq0kMcgVGT":
        Script36();
        break;
      case "6NriVa3Uj9W":
        Script37();
        break;
      case "5oJui3J03gI":
        Script38();
        break;
      case "6HFUT4O8ns6":
        Script39();
        break;
      case "5Ysm6vvGRbL":
        Script40();
        break;
      case "6O8RJfchn1h":
        Script41();
        break;
      case "6k946OK10EL":
        Script42();
        break;
      case "6h3G9cibyVM":
        Script43();
        break;
      case "6XMu8u4nnGr":
        Script44();
        break;
      case "6Lfc3rmW2gO":
        Script45();
        break;
      case "6GnvXuNbTyC":
        Script46();
        break;
      case "6fyyVeUEbNc":
        Script47();
        break;
      case "6Brd83kugmE":
        Script48();
        break;
      case "6TFk6yQbcyW":
        Script49();
        break;
      case "62Q9GTRnKiI":
        Script50();
        break;
      case "64ZVrQBcI8s":
        Script51();
        break;
      case "5rNOXpHjYlL":
        Script52();
        break;
      case "5VoNIYM7NWK":
        Script53();
        break;
      case "6RdJiSNAzpt":
        Script54();
        break;
      case "5gCaHpvi1gZ":
        Script55();
        break;
      case "5XPqcDe5sMK":
        Script56();
        break;
      case "5h1LZNkNiFo":
        Script57();
        break;
      case "6az1Rw6YdmW":
        Script58();
        break;
      case "6IGJ94PyHC8":
        Script59();
        break;
      case "60Am5sMFeEJ":
        Script60();
        break;
      case "5aiTo8kI2NM":
        Script61();
        break;
      case "5fuKnN25ddJ":
        Script62();
        break;
      case "6aHCRCKlSrd":
        Script63();
        break;
      case "6e2vWlcOgBK":
        Script64();
        break;
      case "5cFXIrkqVb0":
        Script65();
        break;
      case "61C3qRYdoMg":
        Script66();
        break;
      case "5WK4jxfN0bk":
        Script67();
        break;
      case "6f00EgtDORY":
        Script68();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const target = object('6a0OuS8XJie');
const duration = 500;
const easing = 'ease-out';
const id = '6hfA1IqifU9';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('6a0OuS8XJie');
const duration = 500;
const easing = 'ease-out';
const id = '6hfA1IqifU9_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('5ZyCbQFoTcC');
const duration = 750;
const easing = 'ease-out';
const id = '6MlD5dUeWx4';
const teeterAmount = 10;
player.addForTriggers(
id,
target.animate(
[ {rotate: '0deg' }, 
{rotate: `-${teeterAmount}deg` }, 
{rotate: `${teeterAmount}deg` }, 
{rotate: `-${teeterAmount}deg` }, 
{rotate: '0deg' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('6VD7kP69fW5');
const duration = 500;
const easing = 'ease-out';
const id = '6XZE1kBQJIl';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  const target = object('6VD7kP69fW5');
const duration = 500;
const easing = 'ease-out';
const id = '6XZE1kBQJIl_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script6 = function()
{
  const target = object('6eveRdnbXcO');
const duration = 500;
const easing = 'ease-out';
const id = '6b1DmXmchvZ';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function()
{
  const target = object('6eveRdnbXcO');
const duration = 500;
const easing = 'ease-out';
const id = '6b1DmXmchvZ_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script8 = function()
{
  const target = object('6Z53I81IcAo');
const duration = 500;
const easing = 'ease-out';
const id = '63AbaZUkcwI';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script9 = function()
{
  const target = object('6Z53I81IcAo');
const duration = 500;
const easing = 'ease-out';
const id = '63AbaZUkcwI_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script10 = function()
{
  const target = object('5tq8VBjES6H');
const duration = 500;
const easing = 'ease-out';
const id = '5jzx9sy7XQM';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script11 = function()
{
  const target = object('5tq8VBjES6H');
const duration = 500;
const easing = 'ease-out';
const id = '5jzx9sy7XQM_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script12 = function()
{
  const target = object('5oXHfjrSyTc');
const duration = 500;
const easing = 'ease-out';
const id = '5jzx9sy7XQM';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script13 = function()
{
  const target = object('5oXHfjrSyTc');
const duration = 500;
const easing = 'ease-out';
const id = '5jzx9sy7XQM_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script14 = function()
{
  const target = object('6crmaJie2VC');
const duration = 500;
const easing = 'ease-out';
const id = '6Jp9aJw7omg';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script15 = function()
{
  const target = object('6crmaJie2VC');
const duration = 500;
const easing = 'ease-out';
const id = '6Jp9aJw7omg_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script16 = function()
{
  const target = object('6hrauYNgyM8');
const duration = 500;
const easing = 'ease-out';
const id = '5djGqj9jyn2';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script17 = function()
{
  const target = object('6hrauYNgyM8');
const duration = 500;
const easing = 'ease-out';
const id = '5djGqj9jyn2_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script18 = function()
{
  const target = object('6eThOxnKDJ9');
const duration = 500;
const easing = 'ease-out';
const id = '6DJVqVRRH3u';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script19 = function()
{
  const target = object('6eThOxnKDJ9');
const duration = 500;
const easing = 'ease-out';
const id = '6DJVqVRRH3u_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script20 = function()
{
  const target = object('6CU9jZiIsNo');
const duration = 500;
const easing = 'ease-out';
const id = '6DJVqVRRH3u';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script21 = function()
{
  const target = object('6CU9jZiIsNo');
const duration = 500;
const easing = 'ease-out';
const id = '6DJVqVRRH3u_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script22 = function()
{
  const target = object('6AaJ9Np37kU');
const duration = 500;
const easing = 'ease-out';
const id = '6DJVqVRRH3u';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script23 = function()
{
  const target = object('6AaJ9Np37kU');
const duration = 500;
const easing = 'ease-out';
const id = '6DJVqVRRH3u_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script24 = function()
{
  const target = object('5kveUOk72iX');
const duration = 500;
const easing = 'ease-out';
const id = '5YeJ6AAi4xH';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script25 = function()
{
  const target = object('5kveUOk72iX');
const duration = 500;
const easing = 'ease-out';
const id = '5YeJ6AAi4xH_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script26 = function()
{
  const target = object('6iKxUYGAZty');
const duration = 500;
const easing = 'ease-out';
const id = '5drXRNDYTji';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script27 = function()
{
  const target = object('6iKxUYGAZty');
const duration = 500;
const easing = 'ease-out';
const id = '5drXRNDYTji_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script28 = function()
{
  const target = object('5sLwGoIAnzJ');
const duration = 500;
const easing = 'ease-out';
const id = '6BBhO4Hjo2t';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script29 = function()
{
  const target = object('5sLwGoIAnzJ');
const duration = 500;
const easing = 'ease-out';
const id = '6BBhO4Hjo2t_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script30 = function()
{
  const target = object('6TISO9pN2Pn');
const duration = 500;
const easing = 'ease-out';
const id = '6BPu4oNKUSU';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script31 = function()
{
  const target = object('6TISO9pN2Pn');
const duration = 500;
const easing = 'ease-out';
const id = '6BPu4oNKUSU_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script32 = function()
{
  const target = object('61mb1pXb7NA');
const duration = 500;
const easing = 'ease-out';
const id = '6BPu4oNKUSU';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script33 = function()
{
  const target = object('61mb1pXb7NA');
const duration = 500;
const easing = 'ease-out';
const id = '6BPu4oNKUSU_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script34 = function()
{
  const target = object('6j1wxmq4UJW');
const duration = 500;
const easing = 'ease-out';
const id = '6BPu4oNKUSU';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script35 = function()
{
  const target = object('6j1wxmq4UJW');
const duration = 500;
const easing = 'ease-out';
const id = '6BPu4oNKUSU_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script36 = function()
{
  const target = object('5qm0DQFQBUf');
const duration = 500;
const easing = 'ease-out';
const id = '6BPu4oNKUSU';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script37 = function()
{
  const target = object('5qm0DQFQBUf');
const duration = 500;
const easing = 'ease-out';
const id = '6BPu4oNKUSU_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script38 = function()
{
  const target = object('6XxwMWDIy6i');
const duration = 500;
const easing = 'ease-out';
const id = '6BPu4oNKUSU';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script39 = function()
{
  const target = object('6XxwMWDIy6i');
const duration = 500;
const easing = 'ease-out';
const id = '6BPu4oNKUSU_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script40 = function()
{
  const target = object('6LKBoN8clyn');
const duration = 500;
const easing = 'ease-out';
const id = '6UllJF7M3bC';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script41 = function()
{
  const target = object('6LKBoN8clyn');
const duration = 500;
const easing = 'ease-out';
const id = '6UllJF7M3bC_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script42 = function()
{
  const target = object('5qJWMQl2V1e');
const duration = 500;
const easing = 'ease-out';
const id = '5gI6Bs5zUqk';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script43 = function()
{
  const target = object('5qJWMQl2V1e');
const duration = 500;
const easing = 'ease-out';
const id = '5gI6Bs5zUqk_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script44 = function()
{
  const target = object('6WGw6dJ05YA');
const duration = 500;
const easing = 'ease-out';
const id = '68s1g4rOzDl';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script45 = function()
{
  const target = object('5dWftvpUxtc');
const duration = 500;
const easing = 'ease-out';
const id = '6j9IHGNkWGW';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script46 = function()
{
  const target = object('6Ywg7OJMpBU');
const duration = 500;
const easing = 'ease-out';
const id = '6UllJF7M3bC';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script47 = function()
{
  const target = object('6Ywg7OJMpBU');
const duration = 500;
const easing = 'ease-out';
const id = '6UllJF7M3bC_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script48 = function()
{
  const target = object('6QachSQsVfZ');
const duration = 500;
const easing = 'ease-out';
const id = '5gI6Bs5zUqk';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script49 = function()
{
  const target = object('6QachSQsVfZ');
const duration = 500;
const easing = 'ease-out';
const id = '5gI6Bs5zUqk_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script50 = function()
{
  const target = object('6RiZP6xndHR');
const duration = 500;
const easing = 'ease-out';
const id = '6KjOHzEcOv3';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script51 = function()
{
  const target = object('6RiZP6xndHR');
const duration = 500;
const easing = 'ease-out';
const id = '6KjOHzEcOv3_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script52 = function()
{
  const target = object('5s8prYkDVzi');
const duration = 500;
const easing = 'ease-out';
const id = '68s1g4rOzDl';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script53 = function()
{
  const target = object('6AlMU10nWlw');
const duration = 500;
const easing = 'ease-out';
const id = '6j9IHGNkWGW';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script54 = function()
{
  const target = object('5h3Hs3viZTC');
const duration = 500;
const easing = 'ease-out';
const id = '6iLCkpEdYjO';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script55 = function()
{
  const target = object('5Wxk1WwRTsk');
const duration = 500;
const easing = 'ease-out';
const id = '5sHqPe4KHrC';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script56 = function()
{
  const target = object('5Wxk1WwRTsk');
const duration = 500;
const easing = 'ease-out';
const id = '5sHqPe4KHrC_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script57 = function()
{
  const target = object('6aPWxaqOlhc');
const duration = 500;
const easing = 'ease-out';
const id = '6X63KeS8blv';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script58 = function()
{
  const target = object('6aPWxaqOlhc');
const duration = 500;
const easing = 'ease-out';
const id = '6X63KeS8blv_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script59 = function()
{
  const target = object('5luIMICU4HM');
const duration = 500;
const easing = 'ease-out';
const id = '6AjdPSDCH25';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script60 = function()
{
  const target = object('5luIMICU4HM');
const duration = 500;
const easing = 'ease-out';
const id = '6AjdPSDCH25_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script61 = function()
{
  const target = object('5p4ZZWN6R2v');
const duration = 500;
const easing = 'ease-out';
const id = '692r88KyDb2';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script62 = function()
{
  const target = object('6feXsdhuxrs');
const duration = 500;
const easing = 'ease-out';
const id = '6PXk06zRBFB';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script63 = function()
{
  const target = object('5iLp8Fbfdhm');
const duration = 500;
const easing = 'ease-out';
const id = '6N38Fil6nDj';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script64 = function()
{
  const target = object('5iLp8Fbfdhm');
const duration = 500;
const easing = 'ease-out';
const id = '6N38Fil6nDj_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script65 = function()
{
  const target = object('5hcdj84HDnj');
const duration = 500;
const easing = 'ease-out';
const id = '6pi3he2A6Ga';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script66 = function()
{
  const target = object('5hcdj84HDnj');
const duration = 500;
const easing = 'ease-out';
const id = '6pi3he2A6Ga_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
