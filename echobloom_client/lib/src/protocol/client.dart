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
import 'dart:async' as _ida;
import 'package:echobloom_client/src/protocol/garden/bloom.dart' as _ijw2j7ne;
import 'package:http/http.dart' as _i85jenna;
import 'package:serverpod_client/serverpod_client.dart' as _isc;
import 'protocol.dart' as _il2as5qe;

/// Anonymous, public and append-only. There is no audio or file endpoint.
/// {@category Endpoint}
class EndpointGarden extends _isc.EndpointRef {
  EndpointGarden(_isc.EndpointCaller caller) : super(caller);

  @override
  String get name => 'garden';

  _ida.Future<List<_ijw2j7ne.Bloom>> latest({int? before}) =>
      caller.callServerEndpoint<List<_ijw2j7ne.Bloom>>(
        'garden',
        'latest',
        {'before': before},
      );

  _ida.Future<_ijw2j7ne.Bloom?> find(int id) =>
      caller.callServerEndpoint<_ijw2j7ne.Bloom?>(
        'garden',
        'find',
        {'id': id},
      );

  _ida.Future<_ijw2j7ne.Bloom> plant(
    String title,
    String artist,
    String source,
    List<int> signature, {
    int? parentId,
  }) => caller.callServerEndpoint<_ijw2j7ne.Bloom>(
    'garden',
    'plant',
    {
      'title': title,
      'artist': artist,
      'source': source,
      'signature': signature,
      'parentId': parentId,
    },
  );
}

class Client extends _isc.ServerpodClientShared {
  Client(
    String host, {
    dynamic securityContext,
    Duration? streamingConnectionTimeout,
    Duration? connectionTimeout,
    Function(
      _isc.MethodCallContext,
      Object,
      StackTrace,
    )?
    onFailedCall,
    Function(_isc.MethodCallContext)? onSucceededCall,
    bool? disconnectStreamsOnLostInternetConnection,
    _i85jenna.Client? httpClientOverride,
  }) : super(
         host,
         _il2as5qe.Protocol(),
         securityContext: securityContext,
         streamingConnectionTimeout: streamingConnectionTimeout,
         connectionTimeout: connectionTimeout,
         onFailedCall: onFailedCall,
         onSucceededCall: onSucceededCall,
         disconnectStreamsOnLostInternetConnection:
             disconnectStreamsOnLostInternetConnection,
         httpClientOverride: httpClientOverride,
       );

  late final EndpointGarden garden = EndpointGarden(this);

  @override
  Map<String, _isc.EndpointRef> get endpointRefLookup => {'garden': garden};

  @override
  Map<String, _isc.ModuleEndpointCaller> get moduleLookup => {};
}
