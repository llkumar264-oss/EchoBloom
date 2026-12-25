import 'dart:io';
import 'dart:math';
import 'dart:convert';

void main() {
  final file = File('echobloom_server/config/passwords.yaml');
  if (file.existsSync()) return;
  final generator = Random.secure();
  String localKey() =>
      base64Url.encode(List.generate(36, (_) => generator.nextInt(256)));
  file.createSync(exclusive: true);
  file.writeAsStringSync(
    'development:\n  database: "${localKey()}"\n  serviceSecret: "${localKey()}"\ntest:\n  database: "${localKey()}"\n',
  );
}
