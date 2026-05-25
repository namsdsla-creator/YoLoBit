Blockly.Blocks['test_hello'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("in loi chao");
    this.appendValueInput("NAME")
        .setCheck("String");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#FF6F00");
    this.setTooltip("");
    this.setHelpUrl("");
  }
};

Blockly.Blocks['test_add'] = {
  init: function() {
    this.appendValueInput("A")
        .setCheck("Number")
        .appendField("tinh tong");
    this.appendValueInput("B")
        .setCheck("Number")
        .appendField("+");
    this.setInputsInline(true);
    this.setOutput(true, null);
    this.setColour("#FF6F00");
    this.setTooltip("");
    this.setHelpUrl("");
  }
};

Blockly.Blocks['test_read_pin'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("doc analog chan")
        .appendField(new Blockly.FieldDropdown([["P0","0"], ["P1","1"], ["P2","2"], ["P3","3"]]), "PIN");
    this.setOutput(true, null);
    this.setColour("#FF6F00");
    this.setTooltip("");
    this.setHelpUrl("");
  }
};

Blockly.Blocks['test_blink'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("nhap nhay LED chan")
        .appendField(new Blockly.FieldDropdown([["P0","0"], ["P1","1"], ["P2","2"], ["P3","3"]]), "PIN");
    this.appendValueInput("TIMES")
        .setCheck("Number")
        .appendField("so lan");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#FF6F00");
    this.setTooltip("");
    this.setHelpUrl("");
  }
};

Blockly.Blocks['test_temperature'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("doc nhiet do (C)");
    this.setOutput(true, null);
    this.setColour("#FF6F00");
    this.setTooltip("");
    this.setHelpUrl("");
  }
};

Blockly.Python['test_hello'] = function(block) {
  var name = Blockly.Python.valueToCode(block, 'NAME', Blockly.Python.ORDER_ATOMIC);
  if (!name) name = "'World'";
  var code = 'display.scroll("Hello, " + str(' + name + ') + "!")\n';
  return code;
};

Blockly.Python['test_add'] = function(block) {
  var a = Blockly.Python.valueToCode(block, 'A', Blockly.Python.ORDER_ATOMIC) || '0';
  var b = Blockly.Python.valueToCode(block, 'B', Blockly.Python.ORDER_ATOMIC) || '0';
  var code = '(' + a + ' + ' + b + ')';
  return [code, Blockly.Python.ORDER_NONE];
};

Blockly.Python['test_read_pin'] = function(block) {
  Blockly.Python.definitions_['import_machine'] = 'from machine import Pin, ADC';
  var pin = block.getFieldValue('PIN');
  var code = 'ADC(Pin(' + pin + ')).read()';
  return [code, Blockly.Python.ORDER_NONE];
};

Blockly.Python['test_blink'] = function(block) {
  Blockly.Python.definitions_['import_machine'] = 'from machine import Pin';
  Blockly.Python.definitions_['import_time'] = 'import time';
  var pin = block.getFieldValue('PIN');
  var times = Blockly.Python.valueToCode(block, 'TIMES', Blockly.Python.ORDER_ATOMIC) || '3';
  var code = 'for _i in range(' + times + '):\n  Pin(' + pin + ', Pin.OUT).value(1)\n  time.sleep_ms(500)\n  Pin(' + pin + ', Pin.OUT).value(0)\n  time.sleep_ms(500)\n';
  return code;
};

Blockly.Python['test_temperature'] = function(block) {
  Blockly.Python.definitions_['import_esp32'] = 'import esp32';
  var code = 'round((esp32.raw_temperature() - 32) * 5.0 / 9.0, 1)';
  return [code, Blockly.Python.ORDER_NONE];
};
