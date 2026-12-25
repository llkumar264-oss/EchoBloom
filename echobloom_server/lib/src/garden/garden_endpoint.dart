import 'package:serverpod/serverpod.dart';
import '../generated/protocol.dart';

/// Anonymous, public and append-only. There is no audio or file endpoint.
class GardenEndpoint extends Endpoint {
  Future<List<Bloom>> latest(Session session, {int? before}) => Bloom.db.find(
    session,
    where: before == null ? null : (b) => b.id < before,
    orderBy: (b) => b.id.desc(),
    limit: 32,
  );

  Future<Bloom?> find(Session session, int id) =>
      Bloom.db.findById(session, id);

  Future<Bloom> plant(
    Session session,
    String title,
    String artist,
    String source,
    List<int> signature, {
    int? parentId,
  }) async {
    final valid = RegExp(r"^[\p{L}\p{N}\p{M} .!_'’-]+$", unicode: true);
    title = title.trim();
    artist = artist.trim();
    if (title.isEmpty ||
        title.length > 32 ||
        artist.isEmpty ||
        artist.length > 20 ||
        !valid.hasMatch(title) ||
        !valid.hasMatch(artist) ||
        !['Microphone', 'Sample'].contains(source) ||
        signature.length != 5 ||
        signature.take(4).any((v) => v < 0 || v > 100) ||
        signature.last < 1 ||
        signature.last > 9999999) {
      throw ArgumentError('Invalid bloom');
    }
    if (parentId != null) {
      final parent = await Bloom.db.findById(session, parentId);
      if (parent == null) throw ArgumentError('Missing parent');
      final a = parent.signature, b = signature;
      signature = [
        (a[0] * .65 + b[0] * .35).round(),
        b[1],
        a[2],
        b[3],
        (a[4] * 31 + b[4]) % 9999999 + 1,
      ];
    }
    return Bloom.db.insertRow(
      session,
      Bloom(
        title: title,
        artist: artist,
        source: source,
        signature: signature,
        parentId: parentId,
        created: DateTime.now().toUtc(),
      ),
    );
  }
}

