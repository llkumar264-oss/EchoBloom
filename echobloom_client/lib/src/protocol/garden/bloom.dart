/* AUTOMATICALLY GENERATED CODE DO NOT MODIFY */
/*   To generate run: "serverpod generate"    */

// ignore_for_file: implementation_imports
// ignore_for_file: library_private_types_in_public_api
// ignore_for_file: non_constant_identifier_names
// ignore_for_file: public_member_api_docs
// ignore_for_file: type_literal_in_constant_pattern
// ignore_for_file: use_super_parameters
// ignore_for_file: invalid_use_of_internal_member

// ignore_for_file: no_leading_underscores_for_library_prefixes
import 'package:echobloom_client/src/protocol/protocol.dart' as _iwbveopa;
import 'package:serverpod_client/serverpod_client.dart' as _isc;

abstract class Bloom
    implements _isc.SerializableModel, _isc.ProtocolSerialization {
  Bloom._({
    this.id,
    required this.title,
    required this.artist,
    required this.source,
    required this.signature,
    this.parentId,
    required this.created,
  });

  factory Bloom({
    int? id,
    required String title,
    required String artist,
    required String source,
    required List<int> signature,
    int? parentId,
    required DateTime created,
  }) = _BloomImpl;

  factory Bloom.fromJson(Map<String, dynamic> jsonSerialization) {
    return Bloom(
      id: jsonSerialization['id'] as int?,
      title: jsonSerialization['title'] as String,
      artist: jsonSerialization['artist'] as String,
      source: jsonSerialization['source'] as String,
      signature: _iwbveopa.Protocol().deserialize<List<int>>(
        jsonSerialization['signature'],
      ),
      parentId: jsonSerialization['parentId'] as int?,
      created: _isc.DateTimeJsonExtension.fromJson(
        jsonSerialization['created'],
      ),
    );
  }

  /// The database id, set if the object has been inserted into the
  /// database or if it has been fetched from the database. Otherwise,
  /// the id will be null.
  int? id;

  String title;

  String artist;

  String source;

  List<int> signature;

  int? parentId;

  DateTime created;

  /// Returns a shallow copy of this [Bloom]
  /// with some or all fields replaced by the given arguments.
  @_isc.useResult
  Bloom copyWith({
    int? id,
    String? title,
    String? artist,
    String? source,
    List<int>? signature,
    int? parentId,
    DateTime? created,
  });
  @override
  Map<String, dynamic> toJson() {
    return {
      '__className__': 'Bloom',
      if (id != null) 'id': id,
      'title': title,
      'artist': artist,
      'source': source,
      'signature': signature.toJson(),
      if (parentId != null) 'parentId': parentId,
      'created': created.toJson(),
    };
  }

  @override
  Map<String, dynamic> toJsonForProtocol() {
    return {
      '__className__': 'Bloom',
      if (id != null) 'id': id,
      'title': title,
      'artist': artist,
      'source': source,
      'signature': signature.toJson(),
      if (parentId != null) 'parentId': parentId,
      'created': created.toJson(),
    };
  }

  @override
  String toString() {
    return _isc.SerializationManager.encode(this);
  }
}

class _Undefined {}

class _BloomImpl extends Bloom {
  _BloomImpl({
    int? id,
    required String title,
    required String artist,
    required String source,
    required List<int> signature,
    int? parentId,
    required DateTime created,
  }) : super._(
         id: id,
         title: title,
         artist: artist,
         source: source,
         signature: signature,
         parentId: parentId,
         created: created,
       );

  /// Returns a shallow copy of this [Bloom]
  /// with some or all fields replaced by the given arguments.
  @_isc.useResult
  @override
  Bloom copyWith({
    Object? id = _Undefined,
    String? title,
    String? artist,
    String? source,
    List<int>? signature,
    Object? parentId = _Undefined,
    DateTime? created,
  }) {
    return Bloom(
      id: id is int? ? id : this.id,
      title: title ?? this.title,
      artist: artist ?? this.artist,
      source: source ?? this.source,
      signature: signature ?? this.signature.map((e0) => e0).toList(),
      parentId: parentId is int? ? parentId : this.parentId,
      created: created ?? this.created,
    );
  }
}
