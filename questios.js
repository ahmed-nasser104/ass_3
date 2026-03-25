// 1)
// event loop is the core of nodeJs ->>> مسؤول انه يبعت لل call stack و ياخد من ال task queue , يبعت لل libuv لو كان فيه حاجة asynchronous
/*
    1) timerOperation ->>> ( setTimeOut , setImmediate , setInterval)
    2) osOperation ->>> (htttp)
    3) longTermOperation ->>> ( fs , crypto )
*/
// pority
/*
    1) check only if there us any timerOperation ready to exute only ( setTimeOut , setInterval )
	2) check on osOperation 
	3) check on longTermOperation 
	4) rest
	5) setImmidiate();
 */
//=============================================================
// 2)
// Libuv ->>> اتبنى بال c و يعتبر العائد الاساسي في ان الكود ميستناش او يشتغل asynchronous
//=============================================================
// 3) لما بيلاقي حاجة synchronous ->>> بيقف عندها لحد ما يخلصها و يعمل bloack لباقي الحاجات
//    لما بيلاقي حاجة asynchronous ->>> بيبعتها لل libuv عشان هو الي بيتعامل مع ال asynchronous
//=============================================================
// 4) callStack ->>> المكان الي بيتنفذ فيه ال كود و بيشتغل بطريقة ال stack ->>> push , pop
//    task queue ->>> ده المكان الي لما الكود يلاقي حاجة asynchronous في يبعتها لل web api بعدين لما بخلص هناك يتبعت على ال task queue
//    event loop ->>> يستلم الي خلص الاول في ال task queue بعدين يبص على ال call stack لو خلاص فاضي و خلص الدنيا بتاعته يبعتله
//=============================================================
// 5)   thread ->>> الجزء الي بيمسك حاجة او بيقوم بعمل مهمة
// ال node js هي single thread بس ال single يعتبر ماسك 4 threa غيره في ممكن نعتبرها راجل بيوزع المهام على 4 اشخاص
// ازاي نقدر نلعب في ال size بتاعها عن طريق ->>> set UV_THREADPOOL_SIZE=2 مثلا
//=============================================================
// 6) for blocking ->>> عادي الكود بيعمل block لكل حاجة لحد ما يخلص الجزء ده
//    for non blocking ->>> ال eventloop بتبعته لل libuv عشان يتعامل هو معاها
