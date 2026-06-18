grammar Commands;

program: app statement* EOF;
WHITESPACE : [ \t\n\r]+ -> skip;
COMMENT : '/*' .*? '*/';
ONE_LINE_COMMENT  : '//' ~[\r\n]*;
INT: [1-9][0-9]*;
FLAG: '-''-'[a-zA-Z0-9_]+;
ARGUMENT: '<'IDENTIFIER'>' | '['IDENTIFIER']';
STRING : '"' .*? '"' ;


VALUE
    : 'true'
    | 'false'
    | INT
    | STRING
    ;

IDENTIFIER : [a-zA-Z0-9_]+;

/////////////////////////////////////////

statement
    : optionDef
    | commandDef;

optionDef
    : comment=COMMENT? id='option' name=IDENTIFIER':' type=IDENTIFIER('='value=VALUE)?';';

commandDef
    : comment=COMMENT? id='command' name=IDENTIFIER (flags+=FLAG)* argdef*';';

app
    : comment=COMMENT? id='app' name=IDENTIFIER';';

argdef
    : onelinecomment=ONE_LINE_COMMENT? arg=ARGUMENT;